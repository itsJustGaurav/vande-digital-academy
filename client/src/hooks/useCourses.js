import { useEffect, useState } from 'react'
import { courses as localCourses } from '../data/siteData.js'
import { getCourses } from '../services/api.js'

export default function useCourses() {
  const [courses, setCourses] = useState(localCourses)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let alive = true
    getCourses().then((data) => { if (alive && Array.isArray(data.courses)) setCourses(data.courses) }).catch(() => {}).finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [])
  return { courses, loading }
}
