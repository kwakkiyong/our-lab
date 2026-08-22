import { NextResponse } from "next/server";
import { cleanNickname, isResultIndex, isResultType, isThemeId, isUuid } from "@/lib/chemistry-validation";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nickname = cleanNickname(body.nickname);

    if (!nickname || !isUuid(body.memberId)) {
      return NextResponse.json({ error: "입장 정보가 올바르지 않아요." }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data: room, error: roomError } = await supabase
      .from("chemistry_rooms")
      .insert({
        host_member_id: body.memberId,
        host_nickname: nickname,
      })
      .select("id")
      .single();

    if (roomError || !room) throw roomError ?? new Error("Room creation failed");

    const results = Array.isArray(body.results)
      ? body.results.filter((result: unknown): result is { themeId: string; resultType: string; resultIndex: number } => {
          if (!result || typeof result !== "object") return false;
          const item = result as Record<string, unknown>;
          return isThemeId(item.themeId) && isResultType(item.resultType) && isResultIndex(item.resultIndex);
        })
      : [];

    if (results.length) {
      const now = new Date().toISOString();
      const { error: resultError } = await supabase.from("chemistry_results").upsert(results.map((savedResult: { themeId: string; resultType: string; resultIndex: number }) => ({
        room_id: room.id,
        member_id: body.memberId,
        nickname,
        theme_id: savedResult.themeId,
        result_type: savedResult.resultType,
        result_index: savedResult.resultIndex,
        updated_at: now,
      })), { onConflict: "room_id,member_id,theme_id" });
      if (resultError) throw resultError;
    }

    return NextResponse.json({ roomId: room.id }, { status: 201 });
  } catch (error) {
    const notConfigured = error instanceof Error && error.message.includes("environment variables");
    return NextResponse.json(
      { error: notConfigured ? "Supabase 연결 정보가 필요해요." : "초대방을 만들지 못했어요." },
      { status: notConfigured ? 503 : 500 },
    );
  }
}
