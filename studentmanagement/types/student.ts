export interface Student {
  id: string
  name: string
  classroomId: string
  present: boolean
}

export interface Classroom {
  id: string
  name: string
  capacity: number
}