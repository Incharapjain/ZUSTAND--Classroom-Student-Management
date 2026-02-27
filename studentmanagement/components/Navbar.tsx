"use client"
import { useStudentStore } from "@/store/studentStore"

export default function Navbar() {
  const total = useStudentStore(state => state.students.length)

  return (
    <div className="bg-blue-600 text-white p-4 font-bold">
      Student Management | Total Students: {total}
    </div>
  )
}