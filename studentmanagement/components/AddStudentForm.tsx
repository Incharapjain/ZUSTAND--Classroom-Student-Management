"use client"
import { useState } from "react"
import { useStudentStore } from "@/store/studentStore"

export default function AddStudentForm() {
  const [name, setName] = useState("")
  const addStudent = useStudentStore(state => state.addStudent)

  return (
    <div className="flex gap-2">
      <input
        className="border p-2 rounded w-full"
        placeholder="Student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
        className="bg-green-500 text-white px-4 rounded"
        onClick={() => {
          if (name.trim()) {
            addStudent(name)
            setName("")
          }
        }}
      >
        Add
      </button>
    </div>
  )
}