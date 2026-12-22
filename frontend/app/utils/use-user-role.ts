export function useUserRole() {
    const route = useRoute()
    const role = useState<'student' | 'teacher'>('user-role', () => 'student')

    watchEffect(() => {
        const queryRole = route.query.role

        if (queryRole === 'teacher') {
            role.value = 'teacher'
        } else if (queryRole === 'student') {
            role.value = 'student'
        }
    })

    return {
        role,
        isTeacher: computed(() => role.value === 'teacher'),
    }
}
