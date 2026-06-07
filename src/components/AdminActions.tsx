"use client";

export function CopyButton({ text }: { text: string }) {
  return (
    <button 
      onClick={() => {
        navigator.clipboard.writeText(text);
        alert("Phone number copied!");
      }}
      className="ml-2 text-xs bg-gray-100 hover:bg-gray-200 p-1 rounded border"
    >
      📋 Copy
    </button>
  );
}

export function ExportCSV({ data }: { data: any[] }) {
  const downloadCSV = () => {
    const headers = ["Name", "Phone", "Room", "Check-In", "Check-Out", "Status"];
    const rows = data.map(iq => [
      iq.guest_name,
      iq.guest_phone,
      iq.room_type,
      iq.check_in,
      iq.check_out,
      iq.status
    ]);

    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `honeyland_bookings_${new Date().toISOString().split('T')[0]}.csv`);
    link.click();
  };

  return (
    <button 
      onClick={downloadCSV}
      className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition"
    >
      📥 Export to Excel (CSV)
    </button>
  );
}