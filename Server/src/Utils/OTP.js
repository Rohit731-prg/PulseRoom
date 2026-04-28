export const otpGenerate = () => {
    let otp = String(Math.floor(Math.random() * 10000));
    if (otp.length != 4) {
        const add = String(Math.floor(Math.random() * 10));
        otp += add
    }
    return otp
}