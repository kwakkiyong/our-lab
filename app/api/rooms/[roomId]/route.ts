import { NextResponse } from "next/server";
import { cleanNickname, isResultIndex, isResultType, isThemeId, isUuid } from "@/lib/chemistry-validation";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

type RoomContext = { params: Promise<{ roomId: string }> };

export async function GET(_request: Request, context: RoomContext) {
  try {
    const { roomId } = await context.params;
    if (!isUuid(roomId)) return NextResponse.json({ error: "잘못된 초대 링크예요." }, { status: 400 });

    const supabase = getSupabaseAdmin();
    const { data: room, error: roomError } = await supabase
      .from("chemistry_rooms")
      .select("id, host_nickname")
      .eq("id", roomId)
      .maybeSingle();

    if (roomError) throw roomError;
    if (!room) return NextResponse.json({ error: "존재하지 않는 초대방이에요." }, { status: 404 });

    const { data: results, error: resultsError } = await supabase
      .from("chemistry_results")
      .select("member_id, nickname, theme_id, result_type, result_index, updated_at")
      .eq("room_id", roomId)
      .order("created_at", { ascending: true });

    if (resultsError) throw resultsError;

    return NextResponse.json({
      room: { id: room.id, hostNickname: room.host_nickname },
      results: (results ?? []).map((item) => ({
        memberId: item.member_id,
        nickname: item.nickname,
        themeId: item.theme_id,
        resultType: item.result_type,
        resultIndex: item.result_index,
        updatedAt: item.updated_at,
      })),
    });
  } catch (error) {
    const notConfigured = error instanceof Error && error.message.includes("environment variables");
    return NextResponse.json(
      { error: notConfigured ? "Supabase 연결 정보가 필요해요." : "친구 결과를 불러오지 못했어요." },
      { status: notConfigured ? 503 : 500 },
    );
  }
}

export async function POST(request: Request, context: RoomContext) {
  try {
    const { roomId } = await context.params;
    const body = await request.json();
    const nickname = cleanNickname(body.nickname);

    if (
      !isUuid(roomId) ||
      !nickname ||
      !isUuid(body.memberId) ||
      !isThemeId(body.themeId) ||
      !isResultType(body.resultType) ||
      !isResultIndex(body.resultIndex)
    ) {
      return NextResponse.json({ error: "테스트 결과 정보가 올바르지 않아요." }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data: room, error: roomError } = await supabase
      .from("chemistry_rooms")
      .select("id")
      .eq("id", roomId)
      .maybeSingle();

    if (roomError) throw roomError;
    if (!room) return NextResponse.json({ error: "존재하지 않는 초대방이에요." }, { status: 404 });

    const { error: resultError } = await supabase.from("chemistry_results").upsert({
      room_id: roomId,
      member_id: body.memberId,
      nickname,
      theme_id: body.themeId,
      result_type: body.resultType,
      result_index: body.resultIndex,
      updated_at: new Date().toISOString(),
    }, { onConflict: "room_id,member_id,theme_id" });

    if (resultError) throw resultError;
    return NextResponse.json({ ok: true });
  } catch (error) {
    const notConfigured = error instanceof Error && error.message.includes("environment variables");
    return NextResponse.json(
      { error: notConfigured ? "Supabase 연결 정보가 필요해요." : "테스트 결과를 저장하지 못했어요." },
      { status: notConfigured ? 503 : 500 },
    );
  }
}
