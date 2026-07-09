import React, { useState, useEffect } from 'react';
import { 
  ClipboardList, Search, Filter, CheckCircle2, XCircle, Clock, 
  Trash2, RefreshCw, LogOut, Lock, ShieldCheck, AlertCircle, Calendar, User, Phone, BookOpen, UserCheck, MessageSquare, Flame
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getInquiries, updateInquiryStatus, deleteInquiry, Inquiry } from '../lib/inquiries';
import { PROGRAMS, INSTRUCTORS } from '../data';

export default function AdminPanel() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed' | 'canceled'>('all');
  const [programFilter, setProgramFilter] = useState('all');

  // Simple Auth
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isReveonAdmin') === 'true';
  });
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '1234') {
      setIsAuthenticated(true);
      localStorage.setItem('isReveonAdmin', 'true');
      setAuthError('');
    } else {
      setAuthError('비밀번호가 일치하지 않습니다. (힌트: 1234)');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isReveonAdmin');
  };

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getInquiries();
      setInquiries(data);
    } catch (err) {
      console.error(err);
      setError('데이터를 불러오는 데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      const data = await getInquiries();
      setInquiries(data);
    } catch (err) {
      console.error(err);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const handleStatusChange = async (id: string, newStatus: 'pending' | 'completed' | 'canceled') => {
    try {
      await updateInquiryStatus(id, newStatus);
      setInquiries(prev => 
        prev.map(item => item.id === id ? { ...item, status: newStatus } : item)
      );
    } catch (err) {
      alert('상태 업데이트에 실패했습니다.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('정말로 이 신청 내역을 삭제하시겠습니까? 삭제 후에는 복구할 수 없습니다.')) {
      return;
    }
    try {
      await deleteInquiry(id);
      setInquiries(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      alert('삭제에 실패했습니다.');
    }
  };

  // Filter logic
  const filteredInquiries = inquiries.filter(item => {
    const matchesSearch = 
      item.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.includes(searchQuery) ||
      (item.userMessage && item.userMessage.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    const matchesProgram = programFilter === 'all' || item.selectedProgram === programFilter;

    return matchesSearch && matchesStatus && matchesProgram;
  });

  // Stats calculation
  const totalCount = inquiries.length;
  const pendingCount = inquiries.filter(i => i.status === 'pending').length;
  const completedCount = inquiries.filter(i => i.status === 'completed').length;
  const canceledCount = inquiries.filter(i => i.status === 'canceled').length;

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '-';
    const date = new Date(timestamp);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-surface-container-low flex items-center justify-center p-6 pt-32 pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-surface border border-outline rounded-3xl p-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary" />
          
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="font-display text-2xl font-bold text-primary">관리자 모드 로그인</h1>
            <p className="text-xs text-secondary mt-2">
              리브온 필라테스 예약 신청 내역 관리를 위해 비밀번호를 입력해주세요.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-secondary tracking-wider uppercase">
                관리자 비밀번호
              </label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="비밀번호를 입력해주세요 (초기: 1234)"
                className="w-full p-3.5 text-sm bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none text-center tracking-widest font-bold"
              />
            </div>

            {authError && (
              <div className="p-3 bg-error-container text-on-error-container text-xs rounded-xl flex items-center gap-2 border border-error/20">
                <AlertCircle className="w-4.5 h-4.5 text-error shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-primary text-on-primary py-3.5 rounded-xl font-bold tracking-wide hover:bg-primary/95 transition-all text-sm shadow-md cursor-pointer flex justify-center items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              인증 및 관리자 모드 진입
            </button>
            
            <p className="text-center text-[11px] text-secondary/60">
              * 데모 가이드: 비밀번호는 <strong className="text-primary">1234</strong> 입니다.
            </p>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-container-low pt-28 md:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-variant pb-6 mb-8">
          <div>
            <span className="text-xs font-accent font-bold text-primary tracking-widest uppercase flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 animate-pulse text-tertiary" />
              Reveon Management Console
            </span>
            <h1 className="font-display text-3xl font-bold text-primary mt-1">예약 신청 관리자 데스크</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="px-4 py-2.5 bg-surface border border-outline-variant hover:border-primary rounded-xl text-xs font-semibold text-secondary hover:text-primary transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              새로고침
            </button>
            
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 bg-error-container/20 text-error border border-error/20 hover:bg-error-container/30 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              로그아웃
            </button>
          </div>
        </div>

        {/* Dashboard Statistics Widget */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: '전체 신청 내역', count: totalCount, icon: ClipboardList, color: 'text-primary bg-primary/10' },
            { label: '상담 대기', count: pendingCount, icon: Clock, color: 'text-amber-600 bg-amber-500/10' },
            { label: '상담 완료', count: completedCount, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-500/10' },
            { label: '예약 취소', count: canceledCount, icon: XCircle, color: 'text-rose-600 bg-rose-500/10' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-surface border border-outline-variant rounded-2xl p-5 flex items-center justify-between">
              <div>
                <span className="text-xs text-secondary font-medium">{stat.label}</span>
                <p className="text-2xl md:text-3xl font-bold text-primary mt-1">{stat.count}건</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          ))}
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-surface border border-outline-variant rounded-2xl p-4 md:p-6 mb-8 flex flex-col md:flex-row gap-4 items-center">
          {/* Search */}
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-secondary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="예약자 성함, 연락처 또는 상담 내용을 검색하세요..."
              className="w-full pl-10 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl text-sm focus:outline-none focus:border-primary"
            />
          </div>

          {/* Status Dropdown */}
          <div className="flex gap-4 w-full md:w-auto">
            <div className="flex items-center gap-2 bg-surface-container-low border border-outline-variant rounded-xl px-3 py-1.5 w-full md:w-48">
              <Filter className="w-4 h-4 text-secondary shrink-0" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="bg-transparent border-none text-xs font-semibold focus:outline-none w-full text-secondary cursor-pointer"
              >
                <option value="all">모든 진행 상태</option>
                <option value="pending">상담 대기 (Pending)</option>
                <option value="completed">상담 완료 (Completed)</option>
                <option value="canceled">예약 취소 (Canceled)</option>
              </select>
            </div>

            <div className="flex items-center gap-2 bg-surface-container-low border border-outline-variant rounded-xl px-3 py-1.5 w-full md:w-48">
              <BookOpen className="w-4 h-4 text-secondary shrink-0" />
              <select
                value={programFilter}
                onChange={(e) => setProgramFilter(e.target.value)}
                className="bg-transparent border-none text-xs font-semibold focus:outline-none w-full text-secondary cursor-pointer"
              >
                <option value="all">모든 프로그램</option>
                {PROGRAMS.map(p => (
                  <option key={p.id} value={p.id}>{p.title}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Loading and Error states */}
        {loading ? (
          <div className="text-center py-20 bg-surface border border-outline-variant rounded-2xl">
            <RefreshCw className="w-8 h-8 text-primary animate-spin mx-auto mb-3" />
            <p className="text-sm text-secondary">예약 목록을 불러오고 있습니다...</p>
          </div>
        ) : error ? (
          <div className="text-center py-16 bg-error-container/10 border border-error/20 rounded-2xl text-error">
            <AlertCircle className="w-10 h-10 mx-auto mb-2" />
            <p className="text-sm font-semibold">{error}</p>
            <button 
              onClick={loadData}
              className="mt-3 px-4 py-2 bg-primary text-on-primary rounded-lg text-xs font-bold"
            >
              다시 시도
            </button>
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="text-center py-20 bg-surface border border-outline-variant rounded-2xl">
            <ClipboardList className="w-12 h-12 text-secondary/40 mx-auto mb-3" />
            <p className="text-sm text-secondary font-medium">조회된 예약 신청 내역이 없습니다.</p>
            <p className="text-xs text-secondary/60 mt-1">검색 조건이나 필터를 변경해보세요.</p>
          </div>
        ) : (
          /* List Card */
          <div className="space-y-4">
            {filteredInquiries.map((inquiry) => {
              const prog = PROGRAMS.find(p => p.id === inquiry.selectedProgram);
              const inst = INSTRUCTORS.find(i => i.id === inquiry.selectedInstructor);

              return (
                <motion.div
                  layout
                  key={inquiry.id}
                  className="bg-surface border border-outline-variant rounded-2xl p-6 shadow-sm hover:shadow-md transition-all relative overflow-hidden"
                >
                  {/* Status Indicator Bar */}
                  <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${
                    inquiry.status === 'completed' ? 'bg-emerald-500' :
                    inquiry.status === 'canceled' ? 'bg-rose-500' : 'bg-amber-500'
                  }`} />

                  {/* Body Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    <div className="space-y-4 flex-1">
                      {/* Name, Time and Status row */}
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-display text-lg font-bold text-primary flex items-center gap-1.5">
                          <User className="w-4 h-4 text-secondary" />
                          {inquiry.userName}
                        </span>
                        
                        <a 
                          href={`tel:${inquiry.phone}`} 
                          className="text-xs font-mono font-bold text-secondary hover:text-primary transition-colors flex items-center gap-1 bg-surface-container px-2.5 py-1 rounded-lg"
                        >
                          <Phone className="w-3 h-3" />
                          {inquiry.phone}
                        </a>

                        <span className="text-[11px] font-mono text-secondary">
                          신청일시: {formatDate(inquiry.createdAt)}
                        </span>

                        {/* Status badge */}
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          inquiry.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                          inquiry.status === 'canceled' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {inquiry.status === 'completed' ? '상담 완료' :
                           inquiry.status === 'canceled' ? '예약 취소' : '상담 대기'}
                        </span>
                      </div>

                      {/* Info grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-surface-container-low p-4 rounded-xl text-xs border border-outline-variant/60">
                        <div className="space-y-1">
                          <span className="text-secondary/80 block">신청 프로그램</span>
                          <strong className="text-primary font-semibold block">{prog ? prog.title : inquiry.selectedProgram}</strong>
                        </div>
                        <div className="space-y-1">
                          <span className="text-secondary/80 block">선호 강사</span>
                          <strong className="text-primary font-semibold block">
                            {inquiry.selectedInstructor === 'any' ? '최적 강사 자동 매칭' : (inst ? inst.name : inquiry.selectedInstructor)}
                          </strong>
                        </div>
                        <div className="space-y-1">
                          <span className="text-secondary/80 block">방문 희망일시</span>
                          <strong className="text-tertiary font-bold block flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 shrink-0" />
                            {inquiry.prefDate} {inquiry.prefTime}
                          </strong>
                        </div>
                        <div className="space-y-1">
                          <span className="text-secondary/80 block">유무선 운동 목적</span>
                          <strong className="text-secondary font-normal block">
                            경험: {inquiry.experienceLevel === 'beginner' ? '무경험' : inquiry.experienceLevel === 'intermediate' ? '1년 미만' : '1년 이상'} / 
                            목적: {
                              inquiry.goal === 'posture' ? '체형교정' : 
                              inquiry.goal === 'pain' ? '통증완화' : 
                              inquiry.goal === 'diet' ? '다이어트' : 
                              inquiry.goal === 'prenatal' ? '산전산후' : '기능재활'
                            }
                          </strong>
                        </div>
                      </div>

                      {/* Request Message */}
                      {inquiry.userMessage && (
                        <div className="bg-primary/5 p-3.5 rounded-xl text-xs text-on-surface-variant flex gap-2">
                          <MessageSquare className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                          <p className="leading-relaxed whitespace-pre-wrap">{inquiry.userMessage}</p>
                        </div>
                      )}
                    </div>

                    {/* Quick action buttons */}
                    <div className="flex lg:flex-col items-center justify-end gap-2 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-outline-variant/60">
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => handleStatusChange(inquiry.id!, 'completed')}
                          disabled={inquiry.status === 'completed'}
                          className="px-3 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white text-xs font-bold rounded-xl flex items-center gap-1 transition-all cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          완료 처리
                        </button>
                        
                        <button
                          onClick={() => handleStatusChange(inquiry.id!, 'canceled')}
                          disabled={inquiry.status === 'canceled'}
                          className="px-3 py-2 bg-rose-500 hover:bg-rose-600 disabled:opacity-40 text-white text-xs font-bold rounded-xl flex items-center gap-1 transition-all cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          취소 처리
                        </button>

                        <button
                          onClick={() => handleStatusChange(inquiry.id!, 'pending')}
                          disabled={inquiry.status === 'pending'}
                          className="px-3 py-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-white text-xs font-bold rounded-xl flex items-center gap-1 transition-all cursor-pointer"
                        >
                          <Clock className="w-3.5 h-3.5" />
                          대기 처리
                        </button>
                      </div>

                      <button
                        onClick={() => handleDelete(inquiry.id!)}
                        className="p-2 bg-surface-container border border-outline-variant hover:border-error hover:text-error rounded-xl transition-all cursor-pointer text-secondary ml-auto lg:ml-0"
                        title="예약 내역 영구 삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
