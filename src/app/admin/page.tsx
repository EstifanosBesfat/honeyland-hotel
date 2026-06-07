import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { CopyButton, ExportCSV } from '@/components/AdminActions';

export default async function AdminDashboard() {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { get(name) { return cookieStore.get(name)?.value } } }
  );

  const { data: inquiries } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-gray-900 text-green-800">Honeyland Admin</h1>
          <ExportCSV data={inquiries || []} />
        </div>

        <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4 text-sm font-bold">Guest Details</th>
                <th className="p-4 text-sm font-bold">Booking</th>
                <th className="p-4 text-sm font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {inquiries?.map((iq) => (
                <tr key={iq.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4">
                    <div className="font-bold text-gray-900">{iq.guest_name}</div>
                    <div className="text-sm text-gray-500 flex items-center">
                      {iq.guest_phone}
                      <CopyButton text={iq.guest_phone} />
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm font-medium">{iq.room_type}</div>
                    <div className="text-xs text-gray-400">{iq.check_in} → {iq.check_out}</div>
                  </td>
                  <td className="p-4">
                     <a 
                       href={`https://wa.me/${iq.guest_phone.replace(/\D/g,'')}`}
                       target="_blank"
                       className="text-xs font-bold text-green-600 bg-green-50 px-3 py-2 rounded-lg border border-green-100 hover:bg-green-100"
                     >
                       Chat on WhatsApp
                     </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}