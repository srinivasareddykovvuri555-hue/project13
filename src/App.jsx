import React from 'react'

export default function App() {
  const students=[{
name:"Srinivasa Reddy",
    regNo:"2500032477",

department:"cse",
    subjects: [
        { name:"Mathematics",attendance:70},
        { name:"CSE",attendance:75},
        { name:"FEDFUI",attendance:70},
        { name:"DSA",attendance:80},
        { name:"DDCA",attendance:50},
      ],
  },
 {
      name:"  Anu Reddy",
      regNo:"2500032577",
      department:"CSE",
      subjects:[
        {name:"Mathematics",attendance:93},
        {name:"CSE",attendance:74},
        {name:"FEDFUI",attendance:56},
        {name:"DSA",attendance:85},
        {name:"DDCA",attendance:19},
      ],
    },
    {
      name:"Arjun Reddy",
      regNo:"2500040017",
      department:"cse",
      subjects:[
        {name:"Mathematics",attendance:53},
        {name:"CSE",attendance:84},
        {name:"FEDFUI",attendance:67},
        {name:"DSA",attendance:75},
        {name:"DDCA",attendance:100},
      ],
    },
]
 const getColor=(percentage)=>{
    if(percentage>75)
      return"bg-green-500";
    if(percentage>=60&&percentage<=75)
      return"bg-yellow-400";
    return"bg-red-500";
  };
  return (
     <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto">
          <h1 className="text-xl font-bold text-center">
            Student Attendance Dashboard
          </h1>
        </div>
      </nav>
      <div className="container mx-auto p-6 space-y-10">
        {students.map((student, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
            {/* Student Details */}
            <div className="mb-6 border-b pb-4">
              <h2 className="text-lg font-bold text-blue-600">
                {student.name}
              </h2>
              <p>
                <span className="font-semibold">Reg No:</span>{" "}
                {student.regNo}
              </p>
              <p>
                <span className="font-semibold">Department:</span>{" "}
                {student.department}
              </p>
            </div>
            <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
              {student.subjects.map((subject, i) => (
                <div
                  key={i}
                  className="bg-gray-50 rounded-xl shadow-md p-4 text-center hover:scale-105 transition-transform duration-300"
                >
                  <h3 className="font-semibold mb-3">{subject.name}</h3>
                  <div
                    className={`text-white text-xl font-bold py-2 rounded-lg ${getColor(
                      subject.attendance
                    )}`}
                  >
                    {subject.attendance}%
                  </div>

                  <p className="mt-2 text-gray-600 text-sm">
                    {subject.attendance > 75
                      ? "Good Standing"
                      : subject.attendance >= 60
                      ? "Warning Zone"
                      : "Shortage"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}