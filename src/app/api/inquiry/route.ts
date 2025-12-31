import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

export async function POST(request: Request) {
  const body = await request.json();
  
  // 1. Save to Supabase
  const { data, error } = await supabase
    .from('inquiries')
    .insert([
      {
        guest_name: body.name,
        guest_phone: body.phone,
        room_type: body.roomType,
        check_in: body.checkIn,
        check_out: body.checkOut,
      },
    ]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}