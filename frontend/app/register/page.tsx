"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { register, setAuthToken } from "@/lib/api"
import { Eye, EyeOff, Loader2, User, Mail, Lock, ShieldCheck, CheckCircle2, XCircle } from "lucide-react"

export default function RegisterPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const passwordValidations = {
    length: password.length >= 8,
    hasNumber: /\d/.test(password),
    hasLower: /[a-z]/.test(password),
    hasUpper: /[A-Z]/.test(password),
  }

  const isPasswordStrong = Object.values(passwordValidations).every(v => v)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!fullName.trim()) {
        setError("Vui lòng nhập họ và tên");
        setLoading(false);
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Vui lòng nhập email hợp lệ");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
        setError("Mật khẩu phải có ít nhất 8 ký tự");
        setLoading(false);
        return;
    }

    if (password !== confirmPassword) {
        setError("Mật khẩu xác nhận không khớp");
        setLoading(false);
        return;
    }

    try {
      const data = await register(email, password, fullName)
      setAuthToken(data.token)
      if (typeof window !== 'undefined') {
        localStorage.setItem('user', JSON.stringify(data.user))
        localStorage.setItem('user_role', data.user.role)
        localStorage.setItem('isAuthenticated', 'true')
      }
      router.push("/")
    } catch (err: any) {
      setError(err.error || "Đăng ký thất bại. Vui lòng thử lại.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-2xl transition-all duration-300 hover:shadow-indigo-200/50">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-indigo-600 rounded-full shadow-lg">
                <ShieldCheck className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
            Tạo tài khoản mới
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Tham gia cộng đồng ChemLab ngay hôm nay
          </p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Họ và tên */}
            <div className="relative group">
              <label className="text-xs font-semibold text-gray-400 uppercase ml-1">Họ và tên</label>
              <div className="relative mt-1">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  type="text"
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-gray-700"
                  placeholder="Nguyễn Văn A"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
            </div>

            {/* Email */}
            <div className="relative group">
              <label className="text-xs font-semibold text-gray-400 uppercase ml-1">Email</label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  type="email"
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-gray-700"
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Mật khẩu */}
            <div className="relative group">
              <label className="text-xs font-semibold text-gray-400 uppercase ml-1">Mật khẩu</label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="block w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-gray-700"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-indigo-600 transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              
              {/* Password strength indicators */}
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px]">
                <span className={`flex items-center gap-1 ${passwordValidations.length ? 'text-green-500' : 'text-gray-400'}`}>
                    {passwordValidations.length ? <CheckCircle2 className="h-3 w-3" /> : <div className="h-3 w-3 border border-gray-300 rounded-full" />}
                    Tối thiểu 8 ký tự
                </span>
                <span className={`flex items-center gap-1 ${passwordValidations.hasNumber ? 'text-green-500' : 'text-gray-400'}`}>
                    {passwordValidations.hasNumber ? <CheckCircle2 className="h-3 w-3" /> : <div className="h-3 w-3 border border-gray-300 rounded-full" />}
                    Gồm chữ số
                </span>
                <span className={`flex items-center gap-1 ${passwordValidations.hasUpper ? 'text-green-500' : 'text-gray-400'}`}>
                    {passwordValidations.hasUpper ? <CheckCircle2 className="h-3 w-3" /> : <div className="h-3 w-3 border border-gray-300 rounded-full" />}
                    Chữ in hoa
                </span>
              </div>
            </div>

            {/* Xác nhận mật khẩu */}
            <div className="relative group">
              <label className="text-xs font-semibold text-gray-400 uppercase ml-1">Xác nhận mật khẩu</label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-gray-700"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl animate-pulse">
              <XCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading || !isPasswordStrong}
              className={`w-full flex justify-center items-center py-4 px-4 border border-transparent text-base font-bold rounded-xl text-white shadow-xl transform transition-all active:scale-95 ${
                loading || !isPasswordStrong 
                ? 'bg-gray-300 cursor-not-allowed shadow-none' 
                : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5'
              }`}
            >
              {loading ? (
                <Loader2 className="animate-spin h-6 w-6" />
              ) : (
                "Đăng ký tài khoản"
              )}
            </button>
          </div>
        </form>

        <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Đã có tài khoản?{" "}
              <Link href="/login" className="font-bold text-indigo-600 hover:text-indigo-500 transition-colors underline decoration-2 underline-offset-4">
                Đăng nhập ngay
              </Link>
            </p>
        </div>
      </div>
    </div>
  )
}
