import { create } from "zustand"
import { Student, Classroom } from "@/types/student"

interface StudentState {
  students: Student[]
  classrooms: Classroom[]
  selectedClassroomId: string

  addStudent: (name: string) => void
  removeStudent: (id: string) => void
  moveStudent: (id: string, classroomId: string) => void
  toggleAttendance: (id: string) => void
  setSelectedClassroom: (id: string) => void

  getTotalStudents: () => number
  getStudentsByClassroom: (id: string) => Student[]
}

export const useStudentStore = create<StudentState>((set, get) => ({
  students: [],

  classrooms: [
    { id: "c1", name: "Class A", capacity: 5 },
    { id: "c2", name: "Class B", capacity: 5 },
  ],

  selectedClassroomId: "c1",

  addStudent: (name) => {
    const { students, selectedClassroomId, classrooms } = get()
    const classroom = classrooms.find(c => c.id === selectedClassroomId)

    if (!classroom) return

    const count = students.filter(
      s => s.classroomId === selectedClassroomId
    ).length

    if (count >= classroom.capacity) {
      alert("Classroom full")
      return
    }

    set({
      students: [
        ...students,
        {
          id: crypto.randomUUID(),
          name,
          classroomId: selectedClassroomId,
          present: true,
        },
      ],
    })
  },

  removeStudent: (id) =>
    set(state => ({
      students: state.students.filter(s => s.id !== id),
    })),

  moveStudent: (id, classroomId) =>
    set(state => ({
      students: state.students.map(s =>
        s.id === id ? { ...s, classroomId } : s
      ),
    })),

  toggleAttendance: (id) =>
    set(state => ({
      students: state.students.map(s =>
        s.id === id ? { ...s, present: !s.present } : s
      ),
    })),

  setSelectedClassroom: (id) =>
    set({ selectedClassroomId: id }),

  getTotalStudents: () => get().students.length,

  getStudentsByClassroom: (id) =>
    get().students.filter(s => s.classroomId === id),
}))