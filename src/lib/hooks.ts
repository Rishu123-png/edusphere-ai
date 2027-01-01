import { useEffect, useRef, useState } from 'react'
import { ref, onValue } from 'firebase/database'
import { db } from './firebase'

/**
 * Shared Firebase RTDB subscription hooks.
 *
 * These replace the copy-pasted useEffect + onValue boilerplate that was
 * duplicated across pages (students / attendance / marks / events).
 * All hooks return empty values when there is no schoolId.
 */

/** schools/{schoolId}/{collection} as a list with the node key injected as `id`. */
export function useSchoolList<T = any>(
  schoolId: string | null | undefined,
  collection: string,
  transform?: (rows: any[]) => T[],
): T[] {
  const [list, setList] = useState<T[]>([])
  const transformRef = useRef(transform)
  transformRef.current = transform

  useEffect(() => {
    if (!schoolId) {
      setList([])
      return
    }
    const unsub = onValue(ref(db, `schools/${schoolId}/${collection}`), (snap) => {
      const v = snap.val() || {}
      const rows = Object.entries(v).map(([id, val]: any) => ({ id, ...val }))
      setList(transformRef.current ? transformRef.current(rows) : (rows as T[]))
    })
    return () => unsub()
  }, [schoolId, collection])

  return list
}

/** A whole RTDB node as a raw record (attendance / marks maps), with optional sub-path. */
export function useSchoolRecord(
  schoolId: string | null | undefined,
  collection: string,
  subPath = '',
): Record<string, any> {
  const [record, setRecord] = useState<Record<string, any>>({})

  useEffect(() => {
    if (!schoolId) {
      setRecord({})
      return
    }
    const unsub = onValue(ref(db, `schools/${schoolId}/${collection}${subPath}`), (snap) => {
      setRecord(snap.val() || {})
    })
    return () => unsub()
  }, [schoolId, collection, subPath])

  return record
}

export function useStudents(schoolId: string | null | undefined) {
  return useSchoolList(schoolId, 'students')
}

export function useAttendance(schoolId: string | null | undefined) {
  return useSchoolRecord(schoolId, 'attendance')
}

export function useMarks(schoolId: string | null | undefined) {
  return useSchoolRecord(schoolId, 'marks')
}
