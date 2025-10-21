import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import EmployeeToolbar from './components/EmployeeToolbar';
import EmployeeFilters from './components/EmployeeFilters';
import EmployeeTable from './components/EmployeeTable';
import EmployeeModal from './components/EmployeeModal';
import BulkActionsBar from './components/BulkActionsBar';
import EmployeePagination from './components/EmployeePagination';

const EmployeeManagement = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    unit: '',
    position: '',
    gender: '',
    privilege: '',
    status: '',
    employmentStatus: ''
  });
  const [sortConfig, setSortConfig] = useState({ key: 'fullName', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock employee data
  const mockEmployees = [
    {
      id: "EMP001",
      pin: "1001",
      fullName: "Dr. Ahmad Wijaya",
      nickname: "Ahmad",
      unit: "Administrasi",
      position: "Kepala Sekolah",
      gender: "Laki-laki",
      rfid: true,
      fingerprint: true,
      face: true,
      privilege: "Admin",
      status: "Active",
      employmentStatus: "Permanent",
      startDate: "2020-01-15T00:00:00Z",
      endDate: null,
      email: "ahmad.wijaya@school.edu",
      phone: "+62 812-3456-7890",
      address: "Jl. Pendidikan No. 123, Jakarta"
    },
    {
      id: "EMP002",
      pin: "1002",
      fullName: "Siti Nurhaliza, S.Pd",
      nickname: "Siti",
      unit: "Guru",
      position: "Guru Kelas",
      gender: "Perempuan",
      rfid: true,
      fingerprint: true,
      face: false,
      privilege: "User",
      status: "Active",
      employmentStatus: "Permanent",
      startDate: "2021-08-01T00:00:00Z",
      endDate: null,
      email: "siti.nurhaliza@school.edu",
      phone: "+62 813-4567-8901",
      address: "Jl. Guru No. 45, Jakarta"
    },
    {
      id: "EMP003",
      pin: "1003",
      fullName: "Budi Santoso",
      nickname: "Budi",
      unit: "Keamanan",
      position: "Satpam",
      gender: "Laki-laki",
      rfid: true,
      fingerprint: false,
      face: false,
      privilege: "User",
      status: "Active",
      employmentStatus: "Contract",
      startDate: "2022-03-01T00:00:00Z",
      endDate: "2025-02-28T00:00:00Z",
      email: "budi.santoso@school.edu",
      phone: "+62 814-5678-9012",
      address: "Jl. Keamanan No. 67, Jakarta"
    },
    {
      id: "EMP004",
      pin: "1004",
      fullName: "Maria Magdalena, S.Kom",
      nickname: "Maria",
      unit: "IT Support",
      position: "IT Support",
      gender: "Perempuan",
      rfid: true,
      fingerprint: true,
      face: true,
      privilege: "Supervisor",
      status: "Active",
      employmentStatus: "Permanent",
      startDate: "2021-06-15T00:00:00Z",
      endDate: null,
      email: "maria.magdalena@school.edu",
      phone: "+62 815-6789-0123",
      address: "Jl. Teknologi No. 89, Jakarta"
    },
    {
      id: "EMP005",
      pin: "1005",
      fullName: "Andi Pratama",
      nickname: "Andi",
      unit: "Kebersihan",
      position: "Cleaning Service",
      gender: "Laki-laki",
      rfid: false,
      fingerprint: true,
      face: false,
      privilege: "User",
      status: "Inactive",
      employmentStatus: "Temporary",
      startDate: "2023-01-10T00:00:00Z",
      endDate: "2024-01-09T00:00:00Z",
      email: "andi.pratama@school.edu",
      phone: "+62 816-7890-1234",
      address: "Jl. Kebersihan No. 12, Jakarta"
    },
    {
      id: "EMP006",
      pin: "1006",
      fullName: "Dewi Sartika, S.Pd",
      nickname: "Dewi",
      unit: "Perpustakaan",
      position: "Pustakawan",
      gender: "Perempuan",
      rfid: true,
      fingerprint: true,
      face: false,
      privilege: "User",
      status: "Active",
      employmentStatus: "Contract",
      startDate: "2022-09-01T00:00:00Z",
      endDate: "2025-08-31T00:00:00Z",
      email: "dewi.sartika@school.edu",
      phone: "+62 817-8901-2345",
      address: "Jl. Perpustakaan No. 34, Jakarta"
    },
    {
      id: "EMP007",
      pin: "1007",
      fullName: "Rudi Hermawan, S.Pd",
      nickname: "Rudi",
      unit: "Guru",
      position: "Guru Mata Pelajaran",
      gender: "Laki-laki",
      rfid: true,
      fingerprint: false,
      face: true,
      privilege: "User",
      status: "Suspended",
      employmentStatus: "Permanent",
      startDate: "2019-07-01T00:00:00Z",
      endDate: null,
      email: "rudi.hermawan@school.edu",
      phone: "+62 818-9012-3456",
      address: "Jl. Pendidik No. 56, Jakarta"
    },
    {
      id: "EMP008",
      pin: "1008",
      fullName: "Lina Marlina, S.E",
      nickname: "Lina",
      unit: "Administrasi",
      position: "Staff Administrasi",
      gender: "Perempuan",
      rfid: true,
      fingerprint: true,
      face: true,
      privilege: "Supervisor",
      status: "Active",
      employmentStatus: "Permanent",
      startDate: "2020-11-01T00:00:00Z",
      endDate: null,
      email: "lina.marlina@school.edu",
      phone: "+62 819-0123-4567",
      address: "Jl. Administrasi No. 78, Jakarta"
    }
  ];

  // Initialize data
  useEffect(() => {
    const loadEmployees = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setEmployees(mockEmployees);
      setIsLoading(false);
    };

    loadEmployees();
  }, []);

  // Filter and sort employees
  const filteredAndSortedEmployees = useMemo(() => {
    let filtered = employees?.filter(employee => {
      const matchesSearch = !filters?.search || 
        employee?.fullName?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        employee?.nickname?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        employee?.pin?.includes(filters?.search) ||
        employee?.unit?.toLowerCase()?.includes(filters?.search?.toLowerCase());
      
      const matchesUnit = !filters?.unit || employee?.unit === filters?.unit;
      const matchesPosition = !filters?.position || employee?.position === filters?.position;
      const matchesGender = !filters?.gender || employee?.gender === filters?.gender;
      const matchesPrivilege = !filters?.privilege || employee?.privilege === filters?.privilege;
      const matchesStatus = !filters?.status || employee?.status === filters?.status;
      const matchesEmploymentStatus = !filters?.employmentStatus || employee?.employmentStatus === filters?.employmentStatus;

      return matchesSearch && matchesUnit && matchesPosition && matchesGender && 
             matchesPrivilege && matchesStatus && matchesEmploymentStatus;
    });

    // Sort employees
    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        let aValue = a?.[sortConfig?.key];
        let bValue = b?.[sortConfig?.key];

        if (typeof aValue === 'string') {
          aValue = aValue?.toLowerCase();
          bValue = bValue?.toLowerCase();
        }

        if (aValue < bValue) {
          return sortConfig?.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig?.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [employees, filters, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedEmployees?.length / itemsPerPage);
  const paginatedEmployees = filteredAndSortedEmployees?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Employee statistics
  const employeeStats = useMemo(() => {
    const total = employees?.length;
    const active = employees?.filter(emp => emp?.status === 'Active')?.length;
    const inactive = employees?.filter(emp => emp?.status === 'Inactive')?.length;
    const suspended = employees?.filter(emp => emp?.status === 'Suspended')?.length;

    return { total, active, inactive, suspended };
  }, [employees]);

  // Event handlers
  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectEmployee = (employeeId) => {
    setSelectedEmployees(prev => 
      prev?.includes(employeeId)
        ? prev?.filter(id => id !== employeeId)
        : [...prev, employeeId]
    );
  };

  const handleSelectAll = () => {
    if (selectedEmployees?.length === paginatedEmployees?.length) {
      setSelectedEmployees([]);
    } else {
      setSelectedEmployees(paginatedEmployees?.map(emp => emp?.id));
    }
  };

  const handleAddEmployee = () => {
    setModalMode('add');
    setSelectedEmployee(null);
    setIsModalOpen(true);
  };

  const handleEditEmployee = (employee) => {
    setModalMode('edit');
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  };

  const handleDeleteEmployee = (employee) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus karyawan ${employee?.fullName}?`)) {
      setEmployees(prev => prev?.filter(emp => emp?.id !== employee?.id));
      setSelectedEmployees(prev => prev?.filter(id => id !== employee?.id));
    }
  };

  const handleSaveEmployee = (employeeData) => {
    if (modalMode === 'add') {
      setEmployees(prev => [...prev, employeeData]);
    } else {
      setEmployees(prev => prev?.map(emp => 
        emp?.id === employeeData?.id ? employeeData : emp
      ));
    }
  };

  const handleBulkDelete = async () => {
    setEmployees(prev => prev?.filter(emp => !selectedEmployees?.includes(emp?.id)));
    setSelectedEmployees([]);
  };

  const handleBulkExport = async () => {
    const selectedData = employees?.filter(emp => selectedEmployees?.includes(emp?.id));
    console.log('Exporting employees:', selectedData);
    // Implement export logic here
  };

  const handleBulkStatusChange = async (status) => {
    setEmployees(prev => prev?.map(emp => 
      selectedEmployees?.includes(emp?.id) ? { ...emp, status } : emp
    ));
    setSelectedEmployees([]);
  };

  const handleImport = async (file) => {
    console.log('Importing file:', file?.name);
    // Implement import logic here
  };

  const handleExport = async (format) => {
    console.log('Exporting to:', format);
    // Implement export logic here
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      unit: '',
      position: '',
      gender: '',
      privilege: '',
      status: '',
      employmentStatus: ''
    });
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSelectedEmployees([]); // Clear selections when changing pages
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
    setSelectedEmployees([]);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header onSidebarToggle={handleSidebarToggle} isSidebarCollapsed={isSidebarCollapsed} />
        <Sidebar isCollapsed={isSidebarCollapsed} onToggle={handleSidebarToggle} />
        
        <main className={`transition-all duration-200 ease-out ${
          isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'
        } pt-16`}>
          <div className="p-6">
            <div className="animate-pulse space-y-6">
              <div className="h-32 bg-muted rounded-lg"></div>
              <div className="h-48 bg-muted rounded-lg"></div>
              <div className="h-96 bg-muted rounded-lg"></div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isCollapsed={isSidebarCollapsed} onToggle={handleSidebarToggle} />
      <main className={`transition-all duration-200 ease-out ${
        isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'
      }`}>
        <div className="p-6">
          <EmployeeToolbar
            onAddEmployee={handleAddEmployee}
            onImport={handleImport}
            onExport={handleExport}
            totalEmployees={employees?.length}
            filteredCount={filteredAndSortedEmployees?.length}
          />

          <EmployeeFilters
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onClearFilters={handleClearFilters}
            employeeStats={employeeStats}
          />

          <EmployeeTable
            employees={paginatedEmployees}
            selectedEmployees={selectedEmployees}
            onSelectEmployee={handleSelectEmployee}
            onSelectAll={handleSelectAll}
            onEditEmployee={handleEditEmployee}
            onDeleteEmployee={handleDeleteEmployee}
            sortConfig={sortConfig}
            onSort={handleSort}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
          />

          <EmployeePagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            totalItems={filteredAndSortedEmployees?.length}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        </div>
      </main>
      <EmployeeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        employee={selectedEmployee}
        onSave={handleSaveEmployee}
        mode={modalMode}
      />
      <BulkActionsBar
        selectedCount={selectedEmployees?.length}
        onBulkDelete={handleBulkDelete}
        onBulkExport={handleBulkExport}
        onBulkStatusChange={handleBulkStatusChange}
        onDeselectAll={() => setSelectedEmployees([])}
      />
    </div>
  );
};

export default EmployeeManagement;