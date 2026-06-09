// /**
//  * useResumeStore.js
//  * ─────────────────
//  * Central state management hook for the entire resume.
//  * Provides:
//  *   • resumeData  — the live resume state object
//  *   • isSaving    — autosave indicator flag
//  *   • helpers     — updatePersonal, addItem, updateItem,
//  *                   removeItem, addSkillToCategory,
//  *                   removeSkillFromCategory, addSkillCategory,
//  *                   removeSkillCategory, reorderItems
//  *
//  * Persists to localStorage on every change (debounced 600ms).
//  * No external state library needed — scales cleanly with context if required later.
//  */

// import { useState, useCallback, useEffect, useRef } from 'react'
// import { defaultResumeData } from '../data/defaultResumeData.js'

// const STORAGE_KEY = 'abuzzz_resume_v1'

// // ── Helpers ────────────────────────────────────────────────────────────────
// function loadFromStorage() {
//   try {
//     const raw = localStorage.getItem(STORAGE_KEY)
//     return raw ? JSON.parse(raw) : null
//   } catch {
//     return null
//   }
// }

// function saveToStorage(data) {
//   try {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
//   } catch {
//     // storage full or private mode — fail silently
//   }
// }

// function generateId(prefix = 'item') {
//   return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
// }

// // ── Hook ───────────────────────────────────────────────────────────────────
// export function useResumeStore() {
//   const [resumeData, setResumeData] = useState(
//     () => loadFromStorage() ?? defaultResumeData
//   )
//   const [isSaving, setIsSaving] = useState(false)
//   const saveTimer = useRef(null)

//   // ── Persist on change (debounced) ────────────────────────────────────────
//   useEffect(() => {
//     setIsSaving(true)
//     clearTimeout(saveTimer.current)
//     saveTimer.current = setTimeout(() => {
//       saveToStorage(resumeData)
//       setIsSaving(false)
//     }, 600)
//     return () => clearTimeout(saveTimer.current)
//   }, [resumeData])

//   // ── Personal details ─────────────────────────────────────────────────────
//   const updatePersonal = useCallback((field, value) => {
//     setResumeData(prev => ({
//       ...prev,
//       personal: { ...prev.personal, [field]: value },
//     }))
//   }, [])

//   // ── Generic section helpers (education, projects, internship, certs, codingProfiles) ──
//   const addItem = useCallback((section, template) => {
//     setResumeData(prev => ({
//       ...prev,
//       [section]: [
//         ...prev[section],
//         { id: generateId(section), ...template },
//       ],
//     }))
//   }, [])

//   const updateItem = useCallback((section, id, field, value) => {
//     setResumeData(prev => ({
//       ...prev,
//       [section]: prev[section].map(item =>
//         item.id === id ? { ...item, [field]: value } : item
//       ),
//     }))
//   }, [])

//   const removeItem = useCallback((section, id) => {
//     setResumeData(prev => ({
//       ...prev,
//       [section]: prev[section].filter(item => item.id !== id),
//     }))
//   }, [])

//   const reorderItems = useCallback((section, fromIndex, toIndex) => {
//     setResumeData(prev => {
//       const arr = [...prev[section]]
//       const [moved] = arr.splice(fromIndex, 1)
//       arr.splice(toIndex, 0, moved)
//       return { ...prev, [section]: arr }
//     })
//   }, [])

//   // ── Skills ────────────────────────────────────────────────────────────────
//   const addSkillCategory = useCallback((catName = 'New Category') => {
//     setResumeData(prev => ({
//       ...prev,
//       skills: [
//         ...prev.skills,
//         { id: generateId('skill'), cat: catName, items: [] },
//       ],
//     }))
//   }, [])

//   const updateSkillCategory = useCallback((id, catName) => {
//     setResumeData(prev => ({
//       ...prev,
//       skills: prev.skills.map(s =>
//         s.id === id ? { ...s, cat: catName } : s
//       ),
//     }))
//   }, [])

//   const removeSkillCategory = useCallback((id) => {
//     setResumeData(prev => ({
//       ...prev,
//       skills: prev.skills.filter(s => s.id !== id),
//     }))
//   }, [])

//   const addSkillToCategory = useCallback((categoryId, skillText) => {
//     const trimmed = skillText.trim()
//     if (!trimmed) return
//     setResumeData(prev => ({
//       ...prev,
//       skills: prev.skills.map(s =>
//         s.id === categoryId
//           ? { ...s, items: [...s.items, trimmed] }
//           : s
//       ),
//     }))
//   }, [])

//   const removeSkillFromCategory = useCallback((categoryId, skillIndex) => {
//     setResumeData(prev => ({
//       ...prev,
//       skills: prev.skills.map(s =>
//         s.id === categoryId
//           ? { ...s, items: s.items.filter((_, i) => i !== skillIndex) }
//           : s
//       ),
//     }))
//   }, [])

//   // ── Custom sections ───────────────────────────────────────────────────────
//   const addCustomSection = useCallback((title = 'Custom Section') => {
//     setResumeData(prev => ({
//       ...prev,
//       customSections: [
//         ...prev.customSections,
//         {
//           id:      generateId('custom'),
//           title,
//           entries: [],
//         },
//       ],
//     }))
//   }, [])

//   const removeCustomSection = useCallback((id) => {
//     setResumeData(prev => ({
//       ...prev,
//       customSections: prev.customSections.filter(s => s.id !== id),
//     }))
//   }, [])

//   const updateCustomSectionTitle = useCallback((id, title) => {
//     setResumeData(prev => ({
//       ...prev,
//       customSections: prev.customSections.map(s =>
//         s.id === id ? { ...s, title } : s
//       ),
//     }))
//   }, [])

//   const addCustomEntry = useCallback((sectionId) => {
//     setResumeData(prev => ({
//       ...prev,
//       customSections: prev.customSections.map(s =>
//         s.id === sectionId
//           ? {
//               ...s,
//               entries: [
//                 ...s.entries,
//                 { id: generateId('entry'), title: '', desc: '', link: '', date: '' },
//               ],
//             }
//           : s
//       ),
//     }))
//   }, [])

//   const updateCustomEntry = useCallback((sectionId, entryId, field, value) => {
//     setResumeData(prev => ({
//       ...prev,
//       customSections: prev.customSections.map(s =>
//         s.id === sectionId
//           ? {
//               ...s,
//               entries: s.entries.map(e =>
//                 e.id === entryId ? { ...e, [field]: value } : e
//               ),
//             }
//           : s
//       ),
//     }))
//   }, [])

//   const removeCustomEntry = useCallback((sectionId, entryId) => {
//     setResumeData(prev => ({
//       ...prev,
//       customSections: prev.customSections.map(s =>
//         s.id === sectionId
//           ? { ...s, entries: s.entries.filter(e => e.id !== entryId) }
//           : s
//       ),
//     }))
//   }, [])

//   // ── Reset ────────────────────────────────────────────────────────────────
//   const resetResume = useCallback(() => {
//     setResumeData(defaultResumeData)
//     localStorage.removeItem(STORAGE_KEY)
//   }, [])

//   return {
//     resumeData,
//     isSaving,

//     // personal
//     updatePersonal,

//     // generic sections
//     addItem,
//     updateItem,
//     removeItem,
//     reorderItems,

//     // skills
//     addSkillCategory,
//     updateSkillCategory,
//     removeSkillCategory,
//     addSkillToCategory,
//     removeSkillFromCategory,

//     // custom sections
//     addCustomSection,
//     removeCustomSection,
//     updateCustomSectionTitle,
//     addCustomEntry,
//     updateCustomEntry,
//     removeCustomEntry,

//     // misc
//     resetResume,
//   }
// }


/**
 * useResumeStore.js
 * ─────────────────
 * Full Resume Store with:
 * ✅ localStorage
 * ✅ Supabase cloud save
 * ✅ one resume per user
 * ✅ auto-fetch user resume
 * ✅ auto-save changes
 */

import {
  useState,
  useCallback,
  useEffect,
  useRef,
} from 'react'

import { defaultResumeData } from '../data/defaultResumeData.js'
import { supabase } from '../lib/supabase'

const STORAGE_KEY = 'abuzzz_resume_v1'

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
function loadFromStorage() {

  try {

    const raw = localStorage.getItem(STORAGE_KEY)

    return raw
      ? JSON.parse(raw)
      : null

  } catch {

    return null
  }
}

function saveToStorage(data) {

  try {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(data)
    )

  } catch {

    // ignore storage issues
  }
}

function generateId(prefix = 'item') {

  return `${prefix}-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 7)}`
}

// ─────────────────────────────────────────────
// STORE
// ─────────────────────────────────────────────
export function useResumeStore() {

  const [resumeData, setResumeData] = useState(
    () => loadFromStorage() ?? defaultResumeData
  )

  const [isSaving, setIsSaving] = useState(false)

  const [user, setUser] = useState(null)

  const saveTimer = useRef(null)

  // ─────────────────────────────────────────────
  // GET USER + LOAD CLOUD RESUME
  // ─────────────────────────────────────────────
  useEffect(() => {

    const getUser = async () => {

      const {
        data: { user },
      } = await supabase.auth.getUser()

      setUser(user)

      if (!user) return

      // CHECK EXISTING RESUME
      const { data: existingResume } = await supabase
        .from('resumes')
        .select('*')
        .eq('user_id', user.id)
        .single()

      // IF EXISTS → LOAD IT
      if (existingResume?.resume_data) {

        setResumeData(existingResume.resume_data)

      } else {

        // CREATE NEW RESUME
        await supabase
          .from('resumes')
          .insert([
            {
              user_id: user.id,
              resume_data: defaultResumeData,
            },
          ])
      }
    }

    getUser()

  }, [])

  // ─────────────────────────────────────────────
  // AUTO SAVE
  // ─────────────────────────────────────────────
  useEffect(() => {

    if (!user) return

    setIsSaving(true)

    clearTimeout(saveTimer.current)

    saveTimer.current = setTimeout(async () => {

      // LOCAL STORAGE
      saveToStorage(resumeData)

      // CLOUD UPDATE
      await supabase
        .from('resumes')
        .update({
          resume_data: resumeData,
        })
        .eq('user_id', user.id)

      setIsSaving(false)

    }, 800)

    return () => clearTimeout(saveTimer.current)

  }, [resumeData, user])

  // ─────────────────────────────────────────────
  // PERSONAL
  // ─────────────────────────────────────────────
  const updatePersonal = useCallback((field, value) => {

    setResumeData(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }))

  }, [])

  // ─────────────────────────────────────────────
  // GENERIC ITEMS
  // ─────────────────────────────────────────────
  const addItem = useCallback((section, template) => {

    setResumeData(prev => ({
      ...prev,
      [section]: [
        ...prev[section],
        {
          id: generateId(section),
          ...template,
        },
      ],
    }))

  }, [])

  const updateItem = useCallback((section, id, field, value) => {

    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].map(item =>
        item.id === id
          ? {
              ...item,
              [field]: value,
            }
          : item
      ),
    }))

  }, [])

  const removeItem = useCallback((section, id) => {

    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter(
        item => item.id !== id
      ),
    }))

  }, [])

  const reorderItems = useCallback((section, fromIndex, toIndex) => {

    setResumeData(prev => {

      const arr = [...prev[section]]

      const [moved] = arr.splice(fromIndex, 1)

      arr.splice(toIndex, 0, moved)

      return {
        ...prev,
        [section]: arr,
      }
    })

  }, [])

  // ─────────────────────────────────────────────
  // SKILLS
  // ─────────────────────────────────────────────
  const addSkillCategory = useCallback((catName = 'New Category') => {

    setResumeData(prev => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          id: generateId('skill'),
          cat: catName,
          items: [],
        },
      ],
    }))

  }, [])

  const updateSkillCategory = useCallback((id, catName) => {

    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(skill =>
        skill.id === id
          ? {
              ...skill,
              cat: catName,
            }
          : skill
      ),
    }))

  }, [])

  const removeSkillCategory = useCallback((id) => {

    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(
        skill => skill.id !== id
      ),
    }))

  }, [])

  const addSkillToCategory = useCallback((categoryId, skillText) => {

    const trimmed = skillText.trim()

    if (!trimmed) return

    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(skill =>
        skill.id === categoryId
          ? {
              ...skill,
              items: [
                ...skill.items,
                trimmed,
              ],
            }
          : skill
      ),
    }))

  }, [])

  const removeSkillFromCategory = useCallback((categoryId, skillIndex) => {

    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(skill =>
        skill.id === categoryId
          ? {
              ...skill,
              items: skill.items.filter(
                (_, i) => i !== skillIndex
              ),
            }
          : skill
      ),
    }))

  }, [])

  // ─────────────────────────────────────────────
  // RESET
  // ─────────────────────────────────────────────
  const resetResume = useCallback(() => {

    setResumeData(defaultResumeData)

    localStorage.removeItem(STORAGE_KEY)

  }, [])

  // ─────────────────────────────────────────────
  // EXPORTS
  // ─────────────────────────────────────────────
  return {

    resumeData,
    isSaving,

    // personal
    updatePersonal,

    // generic
    addItem,
    updateItem,
    removeItem,
    reorderItems,

    // skills
    addSkillCategory,
    updateSkillCategory,
    removeSkillCategory,
    addSkillToCategory,
    removeSkillFromCategory,

    // misc
    resetResume,
  }
}