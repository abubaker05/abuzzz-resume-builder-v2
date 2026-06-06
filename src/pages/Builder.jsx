/**
 * Builder.jsx — Final
 * ────────────────────
 * Full resume builder page.
 * Wires DashboardLayout, all editor sections,
 * CustomSectionsPanel, Toast notifications, and PDF export.
 */

import { useState, useCallback }    from 'react'

import DashboardLayout              from '../components/layout/DashboardLayout.jsx'
import AccordionItem                from '../components/editor/AccordionItem.jsx'
import PersonalSection              from '../components/editor/PersonalSection.jsx'
import EducationSection             from '../components/editor/EducationSection.jsx'
import SkillsSection                from '../components/editor/SkillsSection.jsx'
import ProjectsSection              from '../components/editor/ProjectsSection.jsx'
import InternshipSection            from '../components/editor/InternshipSection.jsx'
import CertificationsSection        from '../components/editor/CertificationsSection.jsx'
import CodingProfilesSection        from '../components/editor/CodingProfilesSection.jsx'
import CustomSectionsPanel          from '../components/editor/CustomSectionsPanel.jsx'
import ResumePreview                from '../components/preview/ResumePreview.jsx'
import ConfirmDialog                from '../components/ui/ConfirmDialog.jsx'

import { useResumeStore }           from '../hooks/useResumeStore.js'
import { useToast }                 from '../components/ui/Toast.jsx'
import { exportToPDF }              from '../utils/exportPDF.js'

export default function Builder() {
  const store                    = useResumeStore()
  const { resumeData, isSaving } = store
  const { showToast }            = useToast()

  const [template,    setTemplate]    = useState('minimal')
  const [isExporting, setIsExporting] = useState(false)

  // ── Reset confirm dialog state ─────────────────────────────────────────
  const [resetDialogOpen, setResetDialogOpen] = useState(false)

  // ── PDF export ─────────────────────────────────────────────────────────
  const handleDownload = useCallback(async () => {
    setIsExporting(true)
    try {
      await exportToPDF('resume-preview-sheet', resumeData.personal.name)
      showToast('Resume downloaded successfully!', 'success')
    } catch {
      showToast('Export failed — please try again.', 'error')
    } finally {
      setIsExporting(false)
    }
  }, [resumeData.personal.name, showToast])

  // ── Reset resume ───────────────────────────────────────────────────────
  const handleReset = useCallback(() => {
    store.resetResume()
    showToast('Resume reset to default.', 'info')
  }, [store, showToast])

  // ── Editor panel ───────────────────────────────────────────────────────
 


      // In Builder.jsx — wrap each AccordionItem with an id div.
// Replace the editorPanel JSX block with this:

const editorPanel = (
  <div className="space-y-1.5">

    <div id="section-personal">
      <AccordionItem icon="👤" title="Personal Details" defaultOpen>
        <PersonalSection
          data={resumeData.personal}
          onUpdate={store.updatePersonal}
        />
      </AccordionItem>
    </div>

    <div id="section-education">
      <AccordionItem
        icon="🎓"
        title="Education"
        defaultOpen
        badge={resumeData.education.length}
      >
        <EducationSection
          items={resumeData.education}
          onAdd={() => {
            store.addItem('education', {
              inst: '', degree: '', spec: '',
              score: '', board: '', start: '', end: '',
            })
            showToast('Education entry added.', 'success')
          }}
          onUpdate={(id, field, value) =>
            store.updateItem('education', id, field, value)
          }
          onRemove={(id) => {
            store.removeItem('education', id)
            showToast('Education entry removed.', 'info')
          }}
        />
      </AccordionItem>
    </div>

    <div id="section-skills">
      <AccordionItem
        icon="⚡"
        title="Skills"
        badge={resumeData.skills.length}
      >
        <SkillsSection
          skills={resumeData.skills}
          onAddCategory={() => {
            store.addSkillCategory()
            showToast('Skill category added.', 'success')
          }}
          onUpdateCategory={store.updateSkillCategory}
          onRemoveCategory={(id) => {
            store.removeSkillCategory(id)
            showToast('Category removed.', 'info')
          }}
          onAddSkill={store.addSkillToCategory}
          onRemoveSkill={store.removeSkillFromCategory}
        />
      </AccordionItem>
    </div>

    <div id="section-projects">
      <AccordionItem
        icon="🚀"
        title="Projects"
        badge={resumeData.projects.length}
      >
        <ProjectsSection
          items={resumeData.projects}
          onAdd={() => {
            store.addItem('projects', {
              title: '', desc: '', tech: '', link: '', date: '',
            })
            showToast('Project added.', 'success')
          }}
          onUpdate={(id, field, value) =>
            store.updateItem('projects', id, field, value)
          }
          onRemove={(id) => {
            store.removeItem('projects', id)
            showToast('Project removed.', 'info')
          }}
        />
      </AccordionItem>
    </div>

    <div id="section-internship">
      <AccordionItem
        icon="💼"
        title="Internship / Experience"
        badge={resumeData.internship.length}
      >
        <InternshipSection
          items={resumeData.internship}
          onAdd={() => {
            store.addItem('internship', {
              role: '', company: '', desc: '', link: '', start: '', end: '',
            })
            showToast('Experience entry added.', 'success')
          }}
          onUpdate={(id, field, value) =>
            store.updateItem('internship', id, field, value)
          }
          onRemove={(id) => {
            store.removeItem('internship', id)
            showToast('Entry removed.', 'info')
          }}
        />
      </AccordionItem>
    </div>

    <div id="section-certs">
      <AccordionItem
        icon="🏆"
        title="Certifications"
        badge={resumeData.certifications.length}
      >
        <CertificationsSection
          items={resumeData.certifications}
          onAdd={() => {
            store.addItem('certifications', {
              name: '', issuer: '', link: '', start: '', end: '',
            })
            showToast('Certification added.', 'success')
          }}
          onUpdate={(id, field, value) =>
            store.updateItem('certifications', id, field, value)
          }
          onRemove={(id) => {
            store.removeItem('certifications', id)
            showToast('Certification removed.', 'info')
          }}
        />
      </AccordionItem>
    </div>

    <div id="section-coding">
      <AccordionItem
        icon="💻"
        title="Coding Profiles"
        badge={resumeData.codingProfiles.length}
      >
        <CodingProfilesSection
          items={resumeData.codingProfiles}
          onAdd={() => {
            store.addItem('codingProfiles', { platform: '', url: '' })
            showToast('Profile added.', 'success')
          }}
          onUpdate={(id, field, value) =>
            store.updateItem('codingProfiles', id, field, value)
          }
          onRemove={(id) => {
            store.removeItem('codingProfiles', id)
            showToast('Profile removed.', 'info')
          }}
        />
      </AccordionItem>
    </div>

    <div id="section-custom">
      <AccordionItem
        icon="📌"
        title="Custom Sections"
        badge={resumeData.customSections.length || undefined}
      >
        <CustomSectionsPanel
          sections={resumeData.customSections}
          onAddSection={(title) => {
            store.addCustomSection(title)
            showToast(`"${title}" section added.`, 'success')
          }}
          onRemoveSection={(id) => {
            store.removeCustomSection(id)
            showToast('Custom section removed.', 'info')
          }}
          onUpdateSectionTitle={store.updateCustomSectionTitle}
          onAddEntry={store.addCustomEntry}
          onUpdateEntry={store.updateCustomEntry}
          onRemoveEntry={store.removeCustomEntry}
        />
      </AccordionItem>
    </div>

    {/* Danger zone */}
    <div className="pt-2 pb-1 px-1">
      <button
        type="button"
        onClick={() => setResetDialogOpen(true)}
        className="
          w-full py-2 text-[11px] text-white/20 hover:text-red-400/60
          hover:bg-red-400/[0.04] border border-transparent
          hover:border-red-400/10 rounded-lg transition-all duration-200
        "
      >
        Reset resume to defaults
      </button>
    </div>

  </div>
)

      {/* ── Custom sections ── */}
      <AccordionItem
        icon="📌"
        title="Custom Sections"
        badge={resumeData.customSections.length || undefined}
      >
        <CustomSectionsPanel
          sections={resumeData.customSections}
          onAddSection={(title) => {
            store.addCustomSection(title)
            showToast(`"${title}" section added.`, 'success')
          }}
          onRemoveSection={(id) => {
            store.removeCustomSection(id)
            showToast('Custom section removed.', 'info')
          }}
          onUpdateSectionTitle={store.updateCustomSectionTitle}
          onAddEntry={store.addCustomEntry}
          onUpdateEntry={store.updateCustomEntry}
          onRemoveEntry={store.removeCustomEntry}
        />
      </AccordionItem>

      {/* ── Danger zone ── */}
      <div className="pt-2 pb-1 px-1">
        <button
          type="button"
          onClick={() => setResetDialogOpen(true)}
          className="
            w-full py-2 text-[11px] text-white/20 hover:text-red-400/60
            hover:bg-red-400/[0.04] border border-transparent
            hover:border-red-400/10 rounded-lg transition-all duration-200
          "
        >
          Reset resume to defaults
        </button>
      </div>

  // ── Preview panel ────────────────────────────────────────────────────────
  const previewPanel = (
    <ResumePreview
      data={resumeData}
      template={template}
    />
  )

  return (
    <>
      <DashboardLayout
        editorPanel={editorPanel}
        previewPanel={previewPanel}
        onDownload={handleDownload}
        isSaving={isSaving || isExporting}
        template={template}
        onTemplateChange={setTemplate}
      />

      <ConfirmDialog
        open={resetDialogOpen}
        title="Reset Resume?"
        message="All your current resume data will be replaced with the default sample content. This cannot be undone."
        confirmLabel="Yes, Reset"
        cancelLabel="Keep My Data"
        variant="danger"
        onConfirm={handleReset}
        onCancel={() => setResetDialogOpen(false)}
      />
    </>
  )
}