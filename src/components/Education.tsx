import { GraduationCap, Award, FolderOpen, FileText, Download } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'Master of Science in Information Technology (MSc IT)',
      institution: 'Geetanjali Group of Colleges',
      location: 'Rajkot, India',
      status: 'Graduated: 2026',
      icon: <GraduationCap size={24} />
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Geetanjali Group of Colleges',
      location: 'Rajkot, India',
      status: 'Graduated: March 2024',
      icon: <Award size={24} />
    }
  ];

  return (
    <section id="education" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 transform hover:-translate-y-2 p-8 border border-slate-700"
              style={{
                animation: `fade-in-up 0.6s ease-out ${index * 0.2}s backwards`
              }}
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6 text-white">
                {edu.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-3 leading-tight">
                {edu.degree}
              </h3>

              <p className="text-lg text-cyan-400 font-semibold mb-2">
                {edu.institution}
              </p>

              <p className="text-slate-300 mb-3">
                {edu.location}
              </p>

              <div className="inline-block px-4 py-2 bg-slate-700 text-cyan-400 rounded-lg font-medium border border-slate-600">
                {edu.status}
              </div>
            </div>
          ))}
        </div>

        <div id="study-details" className="max-w-4xl mx-auto mt-16 scroll-mt-24">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-3">Study Details</h3>
            <p className="text-slate-400">Course syllabus and study materials</p>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-slate-800/70 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-700 bg-slate-800">
              <FolderOpen size={20} className="text-cyan-400" />
              <span className="font-semibold text-white">Study Resources</span>
            </div>

            <div className="divide-y divide-slate-700/70">
              <div>
                <div className="flex items-center gap-3 px-6 py-4 text-slate-200">
                  <FolderOpen size={18} className="text-cyan-400" />
                  <span className="font-medium">syllabus</span>
                </div>
                <div className="grid gap-2 px-6 pb-4 pl-12">
                  {[
                    { name: '1-2_syllabus.pdf', href: '/syllabus/1-2_syllabus.pdf' },
                    { name: 'syllabus-sem 3-4.pdf', href: '/syllabus/syllabus-sem%203-4.pdf' }
                  ].map((file) => (
                    <a
                      key={file.name}
                      href={file.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-700/70 transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <FileText size={17} className="text-red-400" />
                        {file.name}
                      </span>
                      <Download size={17} className="text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 px-6 py-4 text-slate-200">
                  <FolderOpen size={18} className="text-cyan-400" />
                  <span className="font-medium">syllabus_material</span>
                </div>
                <div className="px-6 pb-4 pl-12">
                  <div className="grid gap-2">
                    {[
                      { name: 'Java Unit 1.pdf', href: '/syllabus_material/unit_1.pdf' },
                      { name: 'Unit 1 Java Program Practice New.pdf', href: '/syllabus_material/Unit%201%20Java%20Program%20Practice%20New.pdf' },
                      { name: 'BCA-4 CS-22 Java 95 Programs.pdf', href: '/syllabus_material/BCA-4%20CS-22%20Java%2095%20Programs.pdf' }
                    ].map((file) => (
                      <a
                        key={file.name}
                        href={file.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-700/70 transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <FileText size={17} className="text-red-400" />
                          {file.name}
                        </span>
                        <Download size={17} className="text-slate-500 group-hover:text-cyan-400 transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
