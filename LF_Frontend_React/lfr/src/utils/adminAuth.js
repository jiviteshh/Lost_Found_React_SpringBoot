// Admin Authentication Utilities

const ADMIN_AUTH_KEY = 'adminAuth'
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
}

/**
 * Check if admin is logged in
 */
export const isAdminLoggedIn = () => {
    return localStorage.getItem(ADMIN_AUTH_KEY) === 'true'
}

/**
 * Login admin with credentials
 */
export const loginAdmin = (username, password) => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        localStorage.setItem(ADMIN_AUTH_KEY, 'true')
        return true
    }
    return false
}

/**
 * Logout admin
 */
export const logoutAdmin = () => {
    localStorage.removeItem(ADMIN_AUTH_KEY)
}

/**
 * Require admin auth - redirect to login if not authenticated
 */
export const requireAdminAuth = (navigate) => {
    if (!isAdminLoggedIn()) {
        navigate('/admin/login')
        return false
    }
    return true
}
