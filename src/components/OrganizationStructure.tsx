import { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Briefcase,
  ClipboardList,
  GraduationCap,
  IdCard,
  X,
} from 'lucide-react';
import { Language, TEAM_STRUCTURE, TeamMemberNode } from '../data/content';
import { SafeImage } from './SafeImage';

interface OrganizationStructureProps {
  lang: Language;
  title?: string;
  subtitle?: string;
}

export function OrganizationStructure({
  lang,
  title,
  subtitle,
}: OrganizationStructureProps) {
  const [selectedMember, setSelectedMember] = useState<TeamMemberNode | null>(null);

  const ceo = TEAM_STRUCTURE.find((m) => m.tier === 'ceo') ?? TEAM_STRUCTURE[0];
  const branches = TEAM_STRUCTURE.filter((m) => m.tier === 'branch');

  useEffect(() => {
    if (!selectedMember) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedMember(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMember]);

  const getRoleLabel = (member: TeamMemberNode) =>
    lang === 'id' ? member.roleId : member.roleEn;

  const getDeptLabel = (member: TeamMemberNode) =>
    lang === 'id' ? member.departmentId : member.departmentEn;

  const getEducationLabel = (member: TeamMemberNode) =>
    lang === 'id' ? member.educationId : member.educationEn;

  const getRespLabel = (member: TeamMemberNode) =>
    lang === 'id' ? member.responsibilityId : member.responsibilityEn;

  const getJobDescLabel = (member: TeamMemberNode) =>
    lang === 'id' ? member.jobDescriptionId : member.jobDescriptionEn;

  const copy =
    lang === 'id'
      ? {
          idCardBadge: 'KARTU IDENTITAS TIM',
          viewIdHint: 'Klik foto untuk kartu identitas',
          educationLabel: 'Lulusan',
          responsibilityLabel: 'Tanggung Jawab di Perusahaan',
          jobDescLabel: 'Deskripsi Kerja',
          closeLabel: 'Tutup kartu identitas',
          verifiedFooter: 'ERKAJA ReStep · Tim Kepemimpinan Resmi',
        }
      : {
          idCardBadge: 'TEAM IDENTITY CARD',
          viewIdHint: 'Click photo for identity card',
          educationLabel: 'Education',
          responsibilityLabel: 'Company Responsibility',
          jobDescLabel: 'Brief Job Description',
          closeLabel: 'Close identity card',
          verifiedFooter: 'ERKAJA ReStep · Official Leadership Team',
        };

  return (
    <div aria-label={title || (lang === 'id' ? 'Struktur Organisasi' : 'Organization Structure')}>
      {(title || subtitle) && (
        <div className="max-w-2xl mb-8 sm:mb-10">
          {title && (
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1E201D] [text-wrap:balance]">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-sm text-[#5C5E58] mt-1.5 leading-relaxed">{subtitle}</p>
          )}
        </div>
      )}

      {/* Hierarchical Branching Tree */}
      <div className="flex flex-col items-center">
        {/* Level 1: CEO Top Node */}
        <article className="w-full max-w-md bg-[#FFFFFF] border border-[#D4CFC2] rounded-xl overflow-hidden shadow-xs transition-transform duration-200 hover:-translate-y-0.5">
          <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
            <figure className="sm:col-span-5 bg-[#FFFFFF] border-b sm:border-b-0 sm:border-r border-[#EFECE3] flex items-center justify-center p-3">
              <button
                type="button"
                onClick={() => setSelectedMember(ceo)}
                aria-label={`${ceo.name} — ${copy.viewIdHint}`}
                title={copy.viewIdHint}
                className="group relative w-40 sm:w-full aspect-[3/4] bg-[#FFFFFF] overflow-hidden rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
              >
                <SafeImage
                  src={ceo.photo}
                  alt={`${ceo.name} - ${getRoleLabel(ceo)}`}
                  fallbackLabel={ceo.name}
                  className="w-full h-full object-cover object-top bg-[#FFFFFF] transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#1E201D]/80 text-[#F9F8F4] text-[10px] font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                >
                  <IdCard className="w-3 h-3" />
                  <span>ID</span>
                </span>
              </button>
            </figure>

            <div className="sm:col-span-7 p-5 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wide text-[#4A5D3F] mb-1.5">
                {getRoleLabel(ceo)}
              </p>
              <h4 className="font-display text-lg sm:text-xl font-semibold text-[#1E201D] leading-snug mb-2.5">
                {ceo.name}
              </h4>
              <p className="text-xs sm:text-sm text-[#5C5E58] leading-relaxed">
                {getRespLabel(ceo)}
              </p>
            </div>
          </div>
        </article>

        {/* Central Descending Trunk from CEO */}
        <div
          aria-hidden="true"
          className="w-[2px] h-7 bg-[#4A5D3F]/65 mx-auto"
        />

        {/* Desktop 4-Way Orthogonal Branch Connectors */}
        <div
          aria-hidden="true"
          className="hidden lg:grid grid-cols-4 gap-6 w-full"
        >
          {branches.map((member, idx) => (
            <div key={member.id} className="relative h-7 flex justify-center">
              {idx === 0 && (
                <div className="absolute left-1/2 -right-3 top-0 h-[2px] bg-[#4A5D3F]/65" />
              )}
              {idx > 0 && idx < branches.length - 1 && (
                <div className="absolute -left-3 -right-3 top-0 h-[2px] bg-[#4A5D3F]/65" />
              )}
              {idx === branches.length - 1 && (
                <div className="absolute -left-3 right-1/2 top-0 h-[2px] bg-[#4A5D3F]/65" />
              )}
              <div className="w-[2px] h-full bg-[#4A5D3F]/65" />
            </div>
          ))}
        </div>

        {/* Tablet 2-Way Branch Connectors */}
        <div
          aria-hidden="true"
          className="hidden sm:grid lg:hidden grid-cols-2 gap-6 w-full"
        >
          <div className="relative h-6 flex justify-center">
            <div className="absolute left-1/2 -right-3 top-0 h-[2px] bg-[#4A5D3F]/65" />
            <div className="w-[2px] h-full bg-[#4A5D3F]/65" />
          </div>
          <div className="relative h-6 flex justify-center">
            <div className="absolute -left-3 right-1/2 top-0 h-[2px] bg-[#4A5D3F]/65" />
            <div className="w-[2px] h-full bg-[#4A5D3F]/65" />
          </div>
        </div>

        {/* Level 2: 4 Direct Report Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 w-full">
          {branches.map((member) => (
            <article
              key={member.id}
              className="flex flex-col bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8C2B4] hover:shadow-sm"
            >
              <figure className="bg-[#FFFFFF] border-b border-[#EFECE3] p-4 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  aria-label={`${member.name} — ${copy.viewIdHint}`}
                  title={copy.viewIdHint}
                  className="group relative w-full max-w-[210px] aspect-[3/4] bg-[#FFFFFF] overflow-hidden rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                >
                  <SafeImage
                    src={member.photo}
                    alt={`${member.name} - ${getRoleLabel(member)}`}
                    fallbackLabel={member.name}
                    className="w-full h-full object-cover object-top bg-[#FFFFFF] transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#1E201D]/80 text-[#F9F8F4] text-[10px] font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                  >
                    <IdCard className="w-3 h-3" />
                    <span>ID</span>
                  </span>
                </button>
              </figure>

              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs font-semibold text-[#4A5D3F] mb-1">
                  {getRoleLabel(member)}
                </p>
                <h4 className="font-display text-base sm:text-lg font-semibold text-[#1E201D] leading-snug mb-2">
                  {member.name}
                </h4>
                <p className="text-xs sm:text-sm text-[#5C5E58] leading-relaxed">
                  {getRespLabel(member)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Member Identity Card Popup Modal */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-id-card-name"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity"
          />

          {/* Corporate Identity Card */}
          <div
            data-a11y-filter-target="true"
            className="relative z-10 w-full max-w-md rounded-2xl bg-[#FFFFFF] border border-[#D4CFC2] shadow-2xl overflow-hidden"
          >
            {/* Top ID Card Header Band */}
            <div className="relative bg-[#4A5D3F] text-[#F9F8F4] px-5 pt-4 pb-5">
              {/* Subtle Lanyard Slot Cutout Indicator */}
              <div
                aria-hidden="true"
                className="w-12 h-1.5 rounded-full bg-[#F9F8F4]/30 mx-auto mb-3"
              />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#DCE4D4]">
                    {copy.idCardBadge}
                  </p>
                  <p className="font-display text-base font-semibold tracking-tight mt-0.5">
                    ERKAJA ReStep
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#38482F] text-[#F9F8F4] border border-[#F9F8F4]/20">
                    {selectedMember.employeeCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedMember(null)}
                    aria-label={copy.closeLabel}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#F9F8F4]/85 hover:text-[#FFFFFF] hover:bg-[#38482F] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Identity Header: Portrait + Name + Role */}
            <div className="px-5 pt-5 pb-4 bg-[#F9F8F4] border-b border-[#E2DDD0]">
              <div className="flex items-center gap-4">
                <div className="w-24 sm:w-28 aspect-[3/4] rounded-xl overflow-hidden bg-[#FFFFFF] border-2 border-[#FFFFFF] ring-1 ring-[#D4CFC2] shadow-xs shrink-0">
                  <SafeImage
                    src={selectedMember.photo}
                    alt={`${selectedMember.name} - ${getRoleLabel(selectedMember)}`}
                    fallbackLabel={selectedMember.name}
                    className="w-full h-full object-cover object-top bg-[#FFFFFF]"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#5C5E58]">
                    {getDeptLabel(selectedMember)}
                  </p>
                  <h4
                    id="member-id-card-name"
                    className="font-display text-lg sm:text-xl font-semibold text-[#1E201D] leading-snug"
                  >
                    {selectedMember.name}
                  </h4>
                  <p className="text-xs sm:text-sm font-semibold text-[#4A5D3F] leading-snug">
                    {getRoleLabel(selectedMember)}
                  </p>
                </div>
              </div>
            </div>

            {/* Identity Card Details */}
            <div className="p-5 space-y-4 text-left bg-[#FFFFFF]">
              {/* Education */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#E9EDE4] text-[#4A5D3F] flex items-center justify-center shrink-0 mt-0.5">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5E58]">
                    {copy.educationLabel}
                  </p>
                  <p className="text-sm font-semibold text-[#1E201D] mt-0.5">
                    {getEducationLabel(selectedMember)}
                  </p>
                </div>
              </div>

              {/* Company Responsibility */}
              <div className="flex items-start gap-3 pt-3 border-t border-[#EFECE3]">
                <div className="w-8 h-8 rounded-lg bg-[#E9EDE4] text-[#4A5D3F] flex items-center justify-center shrink-0 mt-0.5">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5E58]">
                    {copy.responsibilityLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-[#1E201D] mt-0.5 leading-relaxed">
                    {getRespLabel(selectedMember)}
                  </p>
                </div>
              </div>

              {/* Brief Job Description */}
              <div className="flex items-start gap-3 pt-3 border-t border-[#EFECE3]">
                <div className="w-8 h-8 rounded-lg bg-[#E9EDE4] text-[#4A5D3F] flex items-center justify-center shrink-0 mt-0.5">
                  <ClipboardList className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5E58]">
                    {copy.jobDescLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5C5E58] mt-0.5 leading-relaxed">
                    {getJobDescLabel(selectedMember)}
                  </p>
                </div>
              </div>
            </div>

            {/* ID Card Footer Strip */}
            <div className="px-5 py-3 bg-[#F9F8F4] border-t border-[#E2DDD0] flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] text-[#4A5D3F] font-medium">
                <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.verifiedFooter}</span>
              </div>
              <span className="font-mono text-[10px] text-[#8C8A82]">2026</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
