"use client"
import { useStudentStore } from "@/store/studentStore"

export default function ClassroomList() {
  const classrooms = useStudentStore(state => state.classrooms)
  const selected = useStudentStore(state => state.selectedClassroomId)
  const setSelected = useStudentStore(state => state.setSelectedClassroom)

  return (
    <div className="space-y-2">
      {classrooms.map(c => (
        <button
          key={c.id}
          onClick={() => setSelected(c.id)}
          className={`block w-full p-2 rounded ${
            selected === c.id ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          {c.name}
        </button>
      ))}
    </div>
  )
}