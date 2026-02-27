"use client"

import Navbar from "@/components/Navbar"
import ClassroomList from "@/components/ClassroomList"
import StudentList from "@/components/StudentList"
import AddStudentForm from "@/components/AddStudentForm"

export default function Home() {
  return (
    <main>
      <Navbar />
      <div className="p-6 grid grid-cols-3 gap-6">
        <div>
          <h2 className="font-bold mb-2">Classrooms</h2>
          <ClassroomList />
        </div>

        <div className="col-span-2 space-y-4">
          <AddStudentForm />
          <StudentList />
        </div>
      </div>
    </main>
  )
}
