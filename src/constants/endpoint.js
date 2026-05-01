export default {
    SEND_OTP: '/api/v1/auth/send-otp',
    VERIFY_OTP: '/api/v1/auth/verify-otp',
    LOGOUT: '/api/v1/auth/logout',

    //profile
    GET_PROFILE: '/api/v1/get-profile',
    UPDATE_PROFILE:'/api/v1/save-profile',
    SAVE_ADDRESS:'/api/v1/save-address',
    //pooja
    GET_POOJA_LIST: '/api/v1/services',
    GET_POOJA_DETAILS: '/api/v1/services/',
    GET_POOJA_KITS: '/api/v1/services/{{service_id}}/kit',
    //bookings
    GET_BOOKINGS: '/api/v1/bookings',
    GET_BOOKING_DETAILS: '/api/v1/bookings/{{booking_id}}',
    CANCEL_BOOKING: '/api/v1/bookings/{{booking_id}}/cancel',
    BOOKING_SUPPORT: '/api/v1/bookings/{{booking_id}}/feedback'
}