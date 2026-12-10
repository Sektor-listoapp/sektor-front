import React from "react";
import Link from "next/link";
import dayjs from "dayjs";
import { useQuery } from "@apollo/client";
import { Empty } from "antd";
import { ROUTES } from "@/constants/router";
import { ACADEMY_COURSE_STUDENTS_QUERY } from "@/lib/sektor-api/queries";
import {
  AcademyEnrollmentStatus,
  Query,
} from "@/lib/sektor-api/__generated__/types";
import { AcademyLoader } from "../academy-layout";
import { friendlyError } from "../constants";
import { Pill } from "../ui";

const STATUS_LABEL: Record<AcademyEnrollmentStatus, string> = {
  [AcademyEnrollmentStatus.Active]: "Cursando",
  [AcademyEnrollmentStatus.Approved]: "Aprobado",
  [AcademyEnrollmentStatus.Completed]: "Completado",
  [AcademyEnrollmentStatus.Dropped]: "Retirado",
};

/** Students enrolled in a course: name and email, linking to their profile. */
const CourseStudents = ({ courseId }: { courseId: string }) => {
  const { data, loading, error } = useQuery<Query>(
    ACADEMY_COURSE_STUDENTS_QUERY,
    { variables: { courseId }, fetchPolicy: "cache-and-network" }
  );
  const students = data?.academyCourseStudents ?? [];

  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold mb-3">
        Alumnos inscritos{data ? ` (${students.length})` : ""}
      </h2>
      {loading && !data ? (
        <AcademyLoader />
      ) : error && !data ? (
        <p className="text-red-500">{friendlyError(error)}</p>
      ) : students.length === 0 ? (
        <Empty description="Aún no hay alumnos inscritos" className="py-6" />
      ) : (
        <div className="bg-white rounded-xl shadow-sm divide-y">
          {students.map((student) => (
            <div
              key={student.id}
              className="p-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4"
            >
              <Link
                href={`${ROUTES.ACADEMY_ADMIN_STUDENT}/${student.id}`}
                className="font-bold text-blue-500 hover:text-blue-400 sm:w-1/3 truncate"
              >
                {student.name}
              </Link>
              <a
                href={`mailto:${student.email}`}
                className="text-sm text-gray-600 hover:underline flex-1 truncate"
              >
                {student.email}
              </a>
              <span className="text-xs text-gray-500">
                {dayjs(student.enrolledAt).format("DD/MM/YYYY")}
              </span>
              <Pill>{STATUS_LABEL[student.status] ?? student.status}</Pill>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default CourseStudents;
