import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    nav: {
      home: 'Home',
      scholarships: 'Scholarships',
      myApplications: 'My Applications',
      dashboard: 'Dashboard',
      logout: 'Logout',
      login: 'Login',
      language: 'Language'
    },
    footer: {
      about: 'About Us',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      copyright: '© 2024 Scholarship System. All rights reserved.'
    },
    home: {
      title: 'Welcome to Scholarship Portal',
      subtitle: 'Find and apply for scholarships easily',
      description: 'Discover thousands of scholarship opportunities and manage your applications all in one place.',
      viewScholarships: 'View Scholarships',
      featured: 'Featured Scholarships' 
    },
    scholarships: {
      title: 'Available Scholarships',
      search: 'Search scholarships...',
      filter: 'Filter',
      amount: 'Amount',
      deadline: 'Deadline',
      eligibility: 'Eligibility',
      apply: 'Apply Now',
      viewDetails: 'View Details',
      noScholarships: 'No scholarships found',
      scholarshipsFound: 'scholarships found'
    },
    application: {
      title: 'Application Form',
      personalInfo: 'Personal Information',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      phone: 'Phone Number',
      dateOfBirth: 'Date of Birth',
      address: 'Address',
      city: 'City',
      country: 'Country',
      educationInfo: 'Education Information',
      university: 'University/Institution',
      field: 'Field of Study',
      gpa: 'GPA',
      academicYear: 'Academic Year',
      documents: 'Upload Documents',
      essay: 'Essay/Personal Statement',
      coverLetter: 'Cover Letter',
      transcript: 'Academic Transcript',
      references: 'References',
      submit: 'Submit Application',
      cancel: 'Cancel',
      required: 'This field is required',
      invalidEmail: 'Please enter a valid email'
    },
    dashboard: {
      title: 'My Dashboard',
      applicationStats: 'Application Statistics',
      applied: 'Applied',
      pending: 'Pending',
      accepted: 'Accepted',
      rejected: 'Rejected',
      myApplications: 'My Applications',
      status: 'Status',
      amount: 'Amount',
      deadline: 'Deadline',
      action: 'Action',
      viewApplication: 'View',
      editApplication: 'Edit',
      withdrawApplication: 'Withdraw',
      noApplications: 'No applications yet'
    },
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      success: 'Success',
      warning: 'Warning',
      back: 'Back',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close'
    }
  },
  fr: {
    nav: {
      home: 'Accueil',
      scholarships: 'Bourses',
      myApplications: 'Mes Candidatures',
      dashboard: 'Tableau de Bord',
      logout: 'Déconnexion',
      login: 'Connexion',
      language: 'Langue'
    },
    footer: {
      about: 'À Propos',
      contact: 'Contact',
      privacy: 'Politique de Confidentialité',
      terms: 'Conditions Générales',
      copyright: '© 2024 Système de Bourses. Tous droits réservés.'
    },
    home: {
      title: 'Bienvenue sur le Portail des Bourses',
      subtitle: 'Trouvez et postulez pour des bourses facilement',
      description: 'Découvrez des milliers d\'opportunités de bourses et gérez vos candidatures en un seul endroit.',
      viewScholarships: 'Voir les Bourses',
      featured: 'Bourses en Vedette'
    },
    scholarships: {
      title: 'Bourses Disponibles',
      search: 'Rechercher des bourses...',
      filter: 'Filtrer',
      amount: 'Montant',
      deadline: 'Date Limite',
      eligibility: 'Éligibilité',
      apply: 'Postuler Maintenant',
      viewDetails: 'Voir les Détails',
      noScholarships: 'Aucune bourse trouvée',
      scholarshipsFound: 'bourses trouvées'
    },
    application: {
      title: 'Formulaire de Candidature',
      personalInfo: 'Informations Personnelles',
      firstName: 'Prénom',
      lastName: 'Nom de Famille',
      email: 'E-mail',
      phone: 'Numéro de Téléphone',
      dateOfBirth: 'Date de Naissance',
      address: 'Adresse',
      city: 'Ville',
      country: 'Pays',
      educationInfo: 'Informations Éducatives',
      university: 'Université/Établissement',
      field: 'Domaine d\'Études',
      gpa: 'GPA',
      academicYear: 'Année Universitaire',
      documents: 'Télécharger des Documents',
      essay: 'Essai/Déclaration Personnelle',
      coverLetter: 'Lettre de Motivation',
      transcript: 'Relevé de Notes',
      references: 'Références',
      submit: 'Soumettre la Candidature',
      cancel: 'Annuler',
      required: 'Ce champ est obligatoire',
      invalidEmail: 'Veuillez entrer une adresse e-mail valide'
    },
    dashboard: {
      title: 'Mon Tableau de Bord',
      applicationStats: 'Statistiques des Candidatures',
      applied: 'Postulé',
      pending: 'En Attente',
      accepted: 'Accepté',
      rejected: 'Rejeté',
      myApplications: 'Mes Candidatures',
      status: 'Statut',
      amount: 'Montant',
      deadline: 'Date Limite',
      action: 'Action',
      viewApplication: 'Voir',
      editApplication: 'Modifier',
      withdrawApplication: 'Retirer',
      noApplications: 'Aucune candidature pour le moment'
    },
    common: {
      loading: 'Chargement...',
      error: 'Une erreur s\'est produite',
      success: 'Succès',
      warning: 'Avertissement',
      back: 'Retour',
      save: 'Enregistrer',
      delete: 'Supprimer',
      edit: 'Modifier',
      close: 'Fermer'
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      scholarships: 'Becas',
      myApplications: 'Mis Solicitudes',
      dashboard: 'Panel de Control',
      logout: 'Cerrar Sesión',
      login: 'Iniciar Sesión',
      language: 'Idioma'
    },
    footer: {
      about: 'Acerca de',
      contact: 'Contacto',
      privacy: 'Política de Privacidad',
      terms: 'Términos y Condiciones',
      copyright: '© 2024 Sistema de Becas. Todos los derechos reservados.'
    },
    home: {
      title: 'Bienvenido al Portal de Becas',
      subtitle: 'Encuentra y solicita becas fácilmente',
      description: 'Descubre miles de oportunidades de becas y gestiona tus solicitudes en un solo lugar.',
      viewScholarships: 'Ver Becas',
      featured: 'Becas Destacadas'
    },
    scholarships: {
      title: 'Becas Disponibles',
      search: 'Buscar becas...',
      filter: 'Filtrar',
      amount: 'Cantidad',
      deadline: 'Fecha Límite',
      eligibility: 'Elegibilidad',
      apply: 'Solicitar Ahora',
      viewDetails: 'Ver Detalles',
      noScholarships: 'No se encontraron becas',
      scholarshipsFound: 'becas encontradas'
    },
    application: {
      title: 'Formulario de Solicitud',
      personalInfo: 'Información Personal',
      firstName: 'Nombre',
      lastName: 'Apellido',
      email: 'Correo Electrónico',
      phone: 'Número de Teléfono',
      dateOfBirth: 'Fecha de Nacimiento',
      address: 'Dirección',
      city: 'Ciudad',
      country: 'País',
      educationInfo: 'Información de Educación',
      university: 'Universidad/Institución',
      field: 'Campo de Estudio',
      gpa: 'GPA',
      academicYear: 'Año Académico',
      documents: 'Cargar Documentos',
      essay: 'Ensayo/Declaración Personal',
      coverLetter: 'Carta de Presentación',
      transcript: 'Expediente Académico',
      references: 'Referencias',
      submit: 'Enviar Solicitud',
      cancel: 'Cancelar',
      required: 'Este campo es obligatorio',
      invalidEmail: 'Por favor ingrese un correo válido'
    },
    dashboard: {
      title: 'Mi Panel de Control',
      applicationStats: 'Estadísticas de Solicitudes',
      applied: 'Solicitado',
      pending: 'Pendiente',
      accepted: 'Aceptado',
      rejected: 'Rechazado',
      myApplications: 'Mis Solicitudes',
      status: 'Estado',
      amount: 'Cantidad',
      deadline: 'Fecha Límite',
      action: 'Acción',
      viewApplication: 'Ver',
      editApplication: 'Editar',
      withdrawApplication: 'Retirar',
      noApplications: 'Sin solicitudes aún'
    },
    common: {
      loading: 'Cargando...',
      error: 'Ocurrió un error',
      success: 'Éxito',
      warning: 'Advertencia',
      back: 'Atrás',
      save: 'Guardar',
      delete: 'Eliminar',
      edit: 'Editar',
      close: 'Cerrar'
    }
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      scholarships: 'المنح الدراسية',
      myApplications: 'تطبيقاتي',
      dashboard: 'لوحة التحكم',
      logout: 'تسجيل الخروج',
      login: 'تسجيل الدخول',
      language: 'اللغة'
    },
    footer: {
      about: 'عن الموقع',
      contact: 'اتصل بنا',
      privacy: 'سياسة الخصوصية',
      terms: 'الشروط والأحكام',
      copyright: '© 2024 نظام المنح الدراسية. جميع الحقوق محفوظة.'
    },
    home: {
      title: 'مرحبا بك في بوابة المنح الدراسية',
      subtitle: 'ابحث عن المنح الدراسية وتقدم بطلب بسهولة',
      description: 'اكتشف آلاف فرص المنح الدراسية وأدر طلباتك في مكان واحد.',
      viewScholarships: 'عرض المنح',
      featured: 'المنح المميزة'
    },
    scholarships: {
      title: 'المنح الدراسية المتاحة',
      search: 'البحث عن المنح...',
      filter: 'تصفية',
      amount: 'المبلغ',
      deadline: 'الموعد النهائي',
      eligibility: 'المؤهلات المطلوبة',
      apply: 'تقدم الآن',
      viewDetails: 'عرض التفاصيل',
      noScholarships: 'لم يتم العثور على منح',
      scholarshipsFound: 'تم العثور على منح'
    },
    application: {
      title: 'نموذج الطلب',
      personalInfo: 'المعلومات الشخصية',
      firstName: 'الاسم الأول',
      lastName: 'اسم العائلة',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      dateOfBirth: 'تاريخ الميلاد',
      address: 'العنوان',
      city: 'المدينة',
      country: 'الدولة',
      educationInfo: 'معلومات التعليم',
      university: 'الجامعة/المؤسسة',
      field: 'مجال الدراسة',
      gpa: 'المعدل التراكمي',
      academicYear: 'السنة الأكاديمية',
      documents: 'تحميل المستندات',
      essay: 'مقال/بيان شخصي',
      coverLetter: 'رسالة تغطية',
      transcript: 'النسخة الأكاديمية',
      references: 'المراجع',
      submit: 'إرسال الطلب',
      cancel: 'إلغاء',
      required: 'هذا الحقل مطلوب',
      invalidEmail: 'الرجاء إدخال بريد إلكتروني صحيح'
    },
    dashboard: {
      title: 'لوحة التحكم الخاصة بي',
      applicationStats: 'إحصائيات الطلب',
      applied: 'مرسل',
      pending: 'قيد الانتظار',
      accepted: 'مقبول',
      rejected: 'مرفوض',
      myApplications: 'طلباتي',
      status: 'الحالة',
      amount: 'المبلغ',
      deadline: 'الموعد النهائي',
      action: 'إجراء',
      viewApplication: 'عرض',
      editApplication: 'تعديل',
      withdrawApplication: 'سحب',
      noApplications: 'لا توجد طلبات حتى الآن'
    },
    common: {
      loading: 'جاري التحميل...',
      error: 'حدث خطأ',
      success: 'النجاح',
      warning: 'تحذير',
      back: 'رجوع',
      save: 'حفظ',
      delete: 'حذف',
      edit: 'تعديل',
      close: 'إغلاق'
    }
  }
}

const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('language') || 'en',
  fallbackLocale: 'en',
  messages
})

export default i18n
