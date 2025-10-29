
import React from 'react';
import { 
    ShieldIcon, 
    AlarmBellIcon, 
    PhoneIcon, 
    PoliceIcon, 
    UsersIcon, 
    UserShieldIcon, 
    LockIcon, 
    BuildingIcon, 
    CameraIcon, 
    ClipboardIcon, 
    ReportIcon
} from './constants/icons';

interface StepCardProps {
  step: number;
  title: string;
  description: string;
  responsible: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

const StepCard: React.FC<StepCardProps> = ({ step, title, description, responsible, Icon }) => (
  <div className="bg-slate-50 rounded-lg p-4 flex flex-col items-center text-center shadow-md border border-slate-200 h-full">
    <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-4xl font-bold mb-3">
      {step}
    </div>
    <h3 className="text-sm md:text-base font-bold text-blue-800 uppercase mb-2 tracking-wide">{title}</h3>
    <Icon className="w-8 h-8 text-blue-500 mb-3" />
    <p className="text-xs md:text-sm text-slate-700 flex-grow">{description}</p>
    <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-200 w-full">
      <span className="font-semibold">Phụ trách:</span> {responsible}
    </p>
  </div>
);


export default function App() {

  const steps = [
    { step: 1, title: 'CÁCH LY ĐỐI TƯỢNG', description: 'Đưa đối tượng ra khỏi khu vực chuyên môn, giữ khoảng cách an toàn.', responsible: 'Bảo vệ', Icon: UsersIcon },
    { step: 2, title: 'BẢO VỆ NHÂN VIÊN Y TẾ', description: 'Hỗ trợ đưa nhân viên y tế bị đe dọa đến vị trí an toàn.', responsible: 'Bảo vệ / Đồng nghiệp', Icon: UserShieldIcon },
    { step: 3, title: 'PHONG TỎA HIỆN TRƯỜNG', description: 'Không cho đối tượng rời khỏi hiện trường, kiểm soát khu vực.', responsible: 'Tổ trưởng bảo vệ', Icon: LockIcon },
    { step: 4, title: 'BÁO LÃNH ĐẠO TRỰC', description: 'Thông báo ngay cho Lãnh đạo trực bệnh viện.', responsible: 'Trưởng ca bảo vệ', Icon: BuildingIcon },
    { step: 5, title: 'GỌI CÔNG AN', description: 'Gọi Công an địa phương/113 khi đối tượng manh động, có hung khí, gây thương tích.', responsible: 'Lãnh đạo trực / Trưởng ca bảo vệ', Icon: PoliceIcon },
    { step: 6, title: 'BẢO VỆ HIỆN TRƯỜNG', description: 'Lưu giữ camera an ninh, ghi nhận thông tin người làm chứng.', responsible: 'Hành chính / Bảo vệ', Icon: CameraIcon },
    { step: 7, title: 'SƠ CỨU & BÁO CÁO', description: 'Sơ cứu nhân viên y tế bị hành hung, lập biên bản sự việc.', responsible: 'Đội phản ứng nhanh', Icon: ClipboardIcon },
    { step: 8, title: 'BÁO CÁO TRONG 2 GIỜ', description: 'Báo cáo bằng văn bản cho Ban Giám đốc và các khoa phòng liên quan trong vòng 2 giờ.', responsible: 'Trưởng ca trực / Hành chính', Icon: ReportIcon },
  ];
  
  return (
    <div className="bg-slate-200 min-h-screen p-4 md:p-8 flex items-center justify-center font-sans">
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-lg overflow-hidden">
        
        {/* Header */}
        <header className="bg-blue-800 text-white p-6 md:p-8 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-wide">
            PHẢN ỨNG NHANH
          </h1>
          <h2 className="text-xl md:text-3xl font-extrabold uppercase tracking-wide mt-1">
            KHI XẢY RA HÀNH VI HÀNH HUNG NHÂN VIÊN Y TẾ
          </h2>
          <p className="mt-4 text-base md:text-lg font-semibold text-blue-200">
            QUY TRÌNH XỬ LÝ NHANH – BẢO VỆ NHÂN VIÊN Y TẾ, NGƯỜI BỆNH VÀ THÂN NHÂN
          </p>
        </header>

        <main className="p-6 md:p-8 space-y-8">
            {/* Objectives Section */}
            <section>
                <div className="flex items-center gap-4 mb-4">
                    <ShieldIcon className="w-10 h-10 text-blue-600 flex-shrink-0" />
                    <h2 className="text-2xl font-bold text-blue-800 uppercase">Mục tiêu</h2>
                </div>
                <ul className="list-disc list-inside space-y-2 text-slate-700 text-base md:text-lg pl-4">
                    <li>Đảm bảo an toàn cho nhân viên y tế, người bệnh và thân nhân.</li>
                    <li>Ngăn chặn và xử lý kịp thời các hành vi bạo lực trong bệnh viện.</li>
                    <li>Duy trì trật tự, không làm gián đoạn công tác cấp cứu, điều trị.</li>
                </ul>
            </section>

            {/* Rapid Alert Section */}
            <section>
                <h2 className="text-2xl font-bold text-blue-800 uppercase mb-4 text-center md:text-left">Báo động khẩn cấp</h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-r-lg">
                        <div className="flex items-center gap-3 mb-2">
                            <AlarmBellIcon className="w-8 h-8 text-blue-600"/>
                            <h3 className="text-xl font-bold text-blue-700">Cấp độ 1 (đe dọa / tấn công trực tiếp)</h3>
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-slate-800 pl-2">
                            <li>Kích hoạt chuông báo động hoặc hô lớn "AN NINH HỖ TRỢ".</li>
                            <li>Bảo vệ có mặt <span className="font-bold bg-yellow-300 text-yellow-900 px-2 py-1 rounded">≤ 1 phút</span>, báo cáo trưởng ca.</li>
                        </ul>
                    </div>
                     <div className="bg-teal-100 border-l-4 border-teal-500 p-4 rounded-r-lg">
                        <div className="flex items-center gap-3 mb-2">
                            <PhoneIcon className="w-8 h-8 text-teal-600"/>
                            <h3 className="text-xl font-bold text-teal-700">Cấp độ 2 (có hung khí / gây thương tích)</h3>
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-slate-800 pl-2">
                            <li>Phong tỏa khu vực, cách ly đối tượng, báo Công an địa phương.</li>
                            <li>Lãnh đạo trực có mặt tại hiện trường để chỉ huy.</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Fast Response Procedure Section */}
            <section>
                <h2 className="text-2xl font-bold text-blue-800 uppercase mb-6 text-center">Quy trình phản ứng nhanh</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {steps.map(s => (
                        <StepCard 
                            key={s.step} 
                            step={s.step} 
                            title={s.title} 
                            description={s.description} 
                            responsible={s.responsible}
                            Icon={s.Icon}
                        />
                    ))}
                </div>
            </section>
        </main>
        
        {/* Footer */}
        <footer className="bg-blue-900 text-white p-4 md:p-6 text-center">
            <p className="font-bold text-base md:text-lg uppercase">Bạo lực với nhân viên y tế là hành vi vi phạm pháp luật</p>
            <p className="font-bold text-base md:text-lg uppercase mt-1">Mọi hành vi hành hung sẽ bị xử lý</p>
        </footer>
      </div>
    </div>
  );
}
