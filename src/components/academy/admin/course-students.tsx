import React, { useState } from "react";
import Link from "next/link";
import dayjs from "dayjs";
import { useMutation, useQuery } from "@apollo/client";
import { Empty, Modal, Select } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightLeft, faTrash } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";
import { ROUTES } from "@/constants/router";
import {
  ACADEMY_COURSE_STUDENTS_QUERY,
  ACADEMY_COURSES_QUERY,
} from "@/lib/sektor-api/queries";
import {
  MOVE_ACADEMY_COURSE_STUDENT,
  REMOVE_ACADEMY_COURSE_STUDENT,
} from "@/lib/sektor-api/mutations";
import {
  AcademyCourseStatus,
  AcademyCourseStudent,
  AcademyEnrollmentStatus,
  Query,
  UserGroups,
} from "@/lib/sektor-api/__generated__/types";
import { useAuthStore } from "@/store/auth";
import { AcademyLoader } from "../academy-layout";
import { friendlyError } from "../constants";
import { Pill } from "../ui";

const STATUS_LABEL: Record<AcademyEnrollmentStatus, string> = {
  [AcademyEnrollmentStatus.Active]: "Cursando",
  [AcademyEnrollmentStatus.Approved]: "Aprobado",
  [AcademyEnrollmentStatus.Completed]: "Completado",
  [AcademyEnrollmentStatus.Dropped]: "Retirado",
};

/** Admin: picks the published course to move a student to. */
const MoveStudentModal = ({
  courseId,
  student,
  onClose,
  onMoved,
}: {
  courseId: string;
  student: AcademyCourseStudent | null;
  onClose: () => void;
  onMoved: () => void;
}) => {
  const [targetId, setTargetId] = useState<string>();
  const { data, loading } = useQuery<Query>(ACADEMY_COURSES_QUERY, {
    variables: { status: AcademyCourseStatus.Published },
    skip: !student,
  });
  const [move, { loading: moving }] = useMutation(MOVE_ACADEMY_COURSE_STUDENT);
  const options = (data?.academyCourses ?? [])
    .filter((course) => course.id !== courseId)
    .map((course) => ({
      value: course.id,
      label: course.maxCapacity
        ? `${course.title} (${course.enrolledCount}/${course.maxCapacity})`
        : course.title,
    }));

  const close = () => {
    setTargetId(undefined);
    onClose();
  };

  const submit = async () => {
    if (!student || !targetId) return;
    try {
      await move({
        variables: { courseId, studentId: student.id, targetCourseId: targetId },
      });
      toast.success(`${student.name} fue movido de curso`);
      setTargetId(undefined);
      onMoved();
    } catch (e) {
      toast.error(friendlyError(e));
    }
  };

  return (
    <Modal
      open={!!student}
      title={`Mover a ${student?.name ?? ""}`}
      okText="Mover"
      cancelText="Cancelar"
      okButtonProps={{ disabled: !targetId, loading: moving }}
      onOk={submit}
      onCancel={close}
      destroyOnClose
    >
      <p className="text-sm text-gray-500 mb-3">
        El alumno sale de este curso y empieza el nuevo desde cero, aunque sea
        de pago. Sus pagos no se modifican.
      </p>
      <Select
        className="w-full"
        showSearch
        optionFilterProp="label"
        placeholder="Selecciona el curso de destino"
        loading={loading}
        options={options}
        value={targetId}
        onChange={setTargetId}
        notFoundContent="No hay otros cursos publicados"
      />
    </Modal>
  );
};

/** Students enrolled in a course: name and email, linking to their profile. */
const CourseStudents = ({ courseId }: { courseId: string }) => {
  const isAdmin = useAuthStore(
    (state) => state.user?.group === UserGroups.Admin
  );
  const { data, loading, error, refetch } = useQuery<Query>(
    ACADEMY_COURSE_STUDENTS_QUERY,
    { variables: { courseId }, fetchPolicy: "cache-and-network" }
  );
  const [removeStudent] = useMutation(REMOVE_ACADEMY_COURSE_STUDENT);
  const [moving, setMoving] = useState<AcademyCourseStudent | null>(null);
  // Static Modal.confirm does not render under React 19 (antd 5).
  const [modal, modalContextHolder] = Modal.useModal();
  const students = data?.academyCourseStudents ?? [];

  const confirmRemove = (student: AcademyCourseStudent) =>
    modal.confirm({
      title: `¿Eliminar a ${student.name} del curso?`,
      content:
        "Pierde el acceso y su progreso en este curso. Sus pagos no se modifican.",
      okText: "Eliminar",
      okButtonProps: { danger: true },
      cancelText: "Cancelar",
      onOk: async () => {
        try {
          await removeStudent({
            variables: { courseId, studentId: student.id },
          });
          toast.success(`${student.name} fue eliminado del curso`);
          refetch();
        } catch (e) {
          toast.error(friendlyError(e));
        }
      },
    });

  return (
    <section className="mt-10">
      {modalContextHolder}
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
              {isAdmin && (
                <span className="flex gap-2">
                  <button
                    type="button"
                    className="px-3 py-1 rounded-lg border border-blue-300 text-blue-500 hover:bg-blue-50 text-sm flex items-center gap-1"
                    onClick={() => setMoving(student)}
                  >
                    <FontAwesomeIcon icon={faRightLeft} /> Mover
                  </button>
                  <button
                    type="button"
                    aria-label={`Eliminar a ${student.name} del curso`}
                    className="px-3 py-1 rounded-lg border border-red-300 text-red-500 hover:bg-red-50"
                    onClick={() => confirmRemove(student)}
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      {isAdmin && (
        <MoveStudentModal
          courseId={courseId}
          student={moving}
          onClose={() => setMoving(null)}
          onMoved={() => {
            setMoving(null);
            refetch();
          }}
        />
      )}
    </section>
  );
};

export default CourseStudents;
