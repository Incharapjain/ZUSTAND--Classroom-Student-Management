"use client"

import { useStudentStore } from "@/store/studentStore"
import { useMemo } from "react"

export default function StudentList() {
  const students = useStudentStore((state) => state.students)
  const selectedClassroomId = useStudentStore(
    (state) => state.selectedClassroomId
  )
  const removeStudent = useStudentStore((state) => state.removeStudent)
  const moveStudent = useStudentStore((state) => state.moveStudent)
  const toggleAttendance = useStudentStore(
    (state) => state.toggleAttendance
  )

  const filteredStudents = useMemo(
    () => students.filter((s) => s.classroomId === selectedClassroomId),
    [students, selectedClassroomId]
  )

  return (
    <div className="space-y-2">
      {filteredStudents.map((s) => (
        <div
          key={s.id}
          className="flex justify-between items-center bg-white p-2 rounded shadow"
        >
          <span>
            {s.name} ({s.present ? "Present" : "Absent"})
          </span>

          <div className="space-x-2">
            <button
              onClick={() => toggleAttendance(s.id)}
              className="px-2 bg-yellow-400 rounded"
            >
              Toggle
            </button>

            <button
              onClick={() =>
                moveStudent(s.id, selectedClassroomId === "c1" ? "c2" : "c1")
              }
              className="px-2 bg-blue-400 rounded"
            >
              Move
            </button>

            <button
              onClick={() => removeStudent(s.id)}
              className="px-2 bg-red-500 text-white rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}