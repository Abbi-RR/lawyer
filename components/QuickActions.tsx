import { MessageCircle, Handshake, FileText, BookOpen } from "lucide-react";

const actions = [
  { name: "Konsultasi", icon: MessageCircle },
  { name: "Ajukan Kasus", icon: Handshake },
  { name: "Dokumen", icon: FileText },
  { name: "Database", icon: BookOpen },
];

export default function QuickActions() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {actions.map((a, i) => {
        const Icon = a.icon;

        return (
          <div
            key={i}
            className="relative overflow-hidden bg-gradient-to-br from-white to-gray-50 rounded-2xl p-5 border border-gray-100 hover:shadow-lg hover:scale-[1.04] transition cursor-pointer"
          >
            {/* glow */}
            <div className="absolute inset-0 bg-green-500/0 hover:bg-green-500/5 transition"></div>

            <div className="relative z-10 flex flex-col gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
                <Icon className="text-green-600" />
              </div>

              <p className="font-medium text-gray-800">{a.name}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}