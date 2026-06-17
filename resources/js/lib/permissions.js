export function can(permissions = [], permission) {
    return permissions.includes(permission);
}

export function hasRole(user, role) {
    return (user?.roles ?? []).some((item) => item.name === role);
}
