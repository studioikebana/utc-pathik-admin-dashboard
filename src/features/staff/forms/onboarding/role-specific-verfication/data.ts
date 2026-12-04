
export type RoleSpecificFormProps = {
  formData: Record<string, any>;
  updateForm: (field: string, value: any) => void;
};

// --------------------------------------------------
// SHARED FIELD TYPES
// --------------------------------------------------

export type SelectOption = {
  label: string;
  value: string;
};

export type RoleFieldConfig = {
  key: string;
  label: string;
  placeholder?: string;
  type?: "text" | "number" | "date" | "textarea" | "select" | "checkbox";
  options?: string[];
  min?: number;
  max?: number;
  suffix?: string;
};

export type RoleSectionConfig = {
  title: string;
  description?: string;
  fields: RoleFieldConfig[];
};

export type RoleConfig = {
  sections: RoleSectionConfig[];
};

// --------------------------------------------------
// SHARED UI CLASSES
// --------------------------------------------------

export const inputClass =
  "h-10 w-full rounded border border-[#EAE2F3] bg-white px-3 text-xs font-medium text-[#292333] outline-none transition placeholder:text-[#B0A5BA] focus:border-[#9B7BC2] focus:ring-2 focus:ring-[#6941A5]/10";

export const labelClass =
  "mb-1.5 block text-xs font-semibold text-[#40364D]";

export const textareaClass =
  "w-full min-h-[90px] rounded-lg border border-[#EAE2F3] bg-white px-3 py-2.5 text-xs font-medium text-[#292333] outline-none resize-y placeholder:text-[#B0A5BA] focus:border-[#9B7BC2] focus:ring-2 focus:ring-[#6941A5]/10";

// --------------------------------------------------
// COMMON ROLE-SPECIFIC OPTIONS
// --------------------------------------------------

export const experienceLevelOptions = [
  "Less than 1 year",
  "1–2 years",
  "3–5 years",
  "6–10 years",
  "More than 10 years",
];

export const yesNoOptions = [
  "Yes",
  "No",
];

export const vehicleCategoryOptions = [
  "Ordinary Bus",
  "Mini Bus",
  "Standard Bus",
  "AC Bus",
  "Volvo Bus",
  "Deluxe Bus",
  "Electric Bus",
  "Other",
];

export const roleSpecificOptions = {
  transportSystems: [
    "Transport Management System",
    "GPS Tracking System",
    "Route Planning Software",
    "Scheduling Software",
    "Fleet Management Software",
    "Microsoft Excel",
    "Other",
  ],

  vehicleMaintenance: [
    "Preventive Maintenance",
    "Corrective Maintenance",
    "Engine Maintenance",
    "Electrical Systems",
    "Brake Systems",
    "Tyre Management",
    "Vehicle Diagnostics",
    "Other",
  ],

  depotSystems: [
    "Depot Management System",
    "Bus Dispatch System",
    "GPS Tracking System",
    "Vehicle Inspection System",
    "Digital Attendance System",
    "Reporting Software",
    "Other",
  ],

  ticketingSystems: [
    "Electronic Ticketing Machine",
    "Digital Ticketing System",
    "Booking Application",
    "UPI / Digital Payment System",
    "POS Machine",
    "Other",
  ],

  customerSystems: [
    "CRM Software",
    "Customer Support Software",
    "Ticket Management System",
    "Booking Management System",
    "Email Support System",
    "Microsoft Office",
    "Other",
  ],

  computerProficiency: [
    "Basic",
    "Intermediate",
    "Advanced",
    "Expert",
  ],
};

// ==================================================
// 1. OPERATIONS MANAGER
// ==================================================


export const operationsManagerConfig: RoleConfig = {
  sections: [
    // --------------------------------------------------
    // 1. TRANSPORT OPERATIONS EXPERIENCE
    // --------------------------------------------------
    {
      title: "Transport Operations Experience",
      description:
        "Capture professional experience in public transport and transport operations management.",
      fields: [
        {
          key: "transportOperationsExperience",
          label: "Total Transport Operations Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "transportOperationsExperienceMonths",
          label: "Additional Experience",
          type: "number",
          min: 0,
          placeholder: "Enter months",
          suffix: "Months",
        },
        {
          key: "operationsManagementExperience",
          label: "Operations Management Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "publicTransportExperience",
          label: "Public Transport Sector Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "routePlanningExperience",
          label: "Route Planning & Scheduling Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "fleetOperationsExperience",
          label: "Fleet Operations Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "depotOperationsExperience",
          label: "Depot Operations Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "staffManagementExperience",
          label: "Transport Staff Management Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "governmentTransportExperience",
          label: "Government Transport Organization Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "interstateTransportExperience",
          label: "Interstate Transport Operations Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "previousOperationsOrganization",
          label: "Previous Organization",
          placeholder: "Enter organization name",
        },
        {
          key: "previousOperationsDesignation",
          label: "Previous Designation",
          placeholder: "Enter designation",
        },
        {
          key: "previousOrganizationType",
          label: "Previous Organization Type",
          type: "select",
          options: [
            "Government Transport Corporation",
            "State Road Transport Corporation",
            "Private Bus Operator",
            "Tourism / Travel Operator",
            "Logistics & Transportation Company",
            "Fleet Management Company",
            "Other",
          ],
        },
      ],
    },

    // --------------------------------------------------
    // 2. ROUTE PLANNING & MANAGEMENT
    // --------------------------------------------------
    {
      title: "Route Planning & Management",
      description:
        "Capture experience in planning, managing and optimizing transport routes.",
      fields: [
        {
          key: "routePlanning",
          label: "Route Planning",
          type: "checkbox",
        },
        {
          key: "routeSurvey",
          label: "Route Survey & Feasibility Assessment",
          type: "checkbox",
        },
        {
          key: "routeOptimization",
          label: "Route Optimization",
          type: "checkbox",
        },
        {
          key: "routeAllocation",
          label: "Bus Route Allocation",
          type: "checkbox",
        },
        {
          key: "routeModification",
          label: "Route Modification & Diversion Management",
          type: "checkbox",
        },
        {
          key: "interstateRouteManagement",
          label: "Interstate Route Management",
          type: "checkbox",
        },
        {
          key: "hillRouteManagement",
          label: "Hill / Mountain Route Management",
          type: "checkbox",
        },
        {
          key: "longDistanceRouteManagement",
          label: "Long-Distance Route Management",
          type: "checkbox",
        },
        {
          key: "routePermitCoordination",
          label: "Route Permit Coordination",
          type: "checkbox",
        },
        {
          key: "routeProfitabilityAnalysis",
          label: "Route Performance & Profitability Analysis",
          type: "checkbox",
        },
        {
          key: "routeDemandAnalysis",
          label: "Passenger Demand Analysis",
          type: "checkbox",
        },
        {
          key: "routeCoverageMonitoring",
          label: "Route Coverage Monitoring",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 3. SCHEDULE & TRIP MANAGEMENT
    // --------------------------------------------------
    {
      title: "Schedule & Trip Management",
      description:
        "Capture responsibilities related to bus schedules, trip planning and service execution.",
      fields: [
        {
          key: "scheduleManagement",
          label: "Bus Schedule Management",
          type: "checkbox",
        },
        {
          key: "timetablePreparation",
          label: "Timetable Preparation",
          type: "checkbox",
        },
        {
          key: "tripPlanning",
          label: "Daily Trip Planning",
          type: "checkbox",
        },
        {
          key: "tripAllocation",
          label: "Trip Allocation",
          type: "checkbox",
        },
        {
          key: "busDepartureCoordination",
          label: "Bus Departure Coordination",
          type: "checkbox",
        },
        {
          key: "arrivalMonitoring",
          label: "Bus Arrival Monitoring",
          type: "checkbox",
        },
        {
          key: "serviceFrequencyManagement",
          label: "Service Frequency Management",
          type: "checkbox",
        },
        {
          key: "peakHourPlanning",
          label: "Peak Hour Service Planning",
          type: "checkbox",
        },
        {
          key: "nightServiceManagement",
          label: "Night Service Management",
          type: "checkbox",
        },
        {
          key: "specialServicePlanning",
          label: "Special / Additional Service Planning",
          type: "checkbox",
        },
        {
          key: "tripCancellationManagement",
          label: "Trip Cancellation Management",
          type: "checkbox",
        },
        {
          key: "serviceDisruptionManagement",
          label: "Service Disruption Management",
          type: "checkbox",
        },
        {
          key: "scheduleAdherenceMonitoring",
          label: "Schedule Adherence Monitoring",
          type: "checkbox",
        },
        {
          key: "missedTripManagement",
          label: "Missed Trip Management",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 4. BUS & FLEET COORDINATION
    // --------------------------------------------------
    {
      title: "Bus & Fleet Coordination",
      description:
        "Capture experience coordinating buses with fleet, maintenance and operational teams.",
      fields: [
        {
          key: "busCoordination",
          label: "Bus Deployment Coordination",
          type: "checkbox",
        },
        {
          key: "fleetAvailabilityMonitoring",
          label: "Fleet Availability Monitoring",
          type: "checkbox",
        },
        {
          key: "busAllocation",
          label: "Bus Allocation to Routes",
          type: "checkbox",
        },
        {
          key: "replacementBusManagement",
          label: "Replacement Bus Management",
          type: "checkbox",
        },
        {
          key: "breakdownCoordination",
          label: "Bus Breakdown Coordination",
          type: "checkbox",
        },
        {
          key: "maintenanceCoordination",
          label: "Maintenance Team Coordination",
          type: "checkbox",
        },
        {
          key: "vehicleFitnessMonitoring",
          label: "Vehicle Fitness & Availability Monitoring",
          type: "checkbox",
        },
        {
          key: "fuelCoordination",
          label: "Fuel Availability Coordination",
          type: "checkbox",
        },
        {
          key: "vehicleUtilizationMonitoring",
          label: "Vehicle Utilization Monitoring",
          type: "checkbox",
        },
        {
          key: "fleetDeploymentPlanning",
          label: "Fleet Deployment Planning",
          type: "checkbox",
        },
        {
          key: "busDowntimeMonitoring",
          label: "Bus Downtime Monitoring",
          type: "checkbox",
        },
        {
          key: "electricBusOperations",
          label: "Electric Bus Operations Coordination",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 5. STAFF & DUTY MANAGEMENT
    // --------------------------------------------------
    {
      title: "Staff & Duty Management",
      description:
        "Capture experience managing drivers, conductors and other transport operations personnel.",
      fields: [
        {
          key: "staffCoordination",
          label: "Staff Coordination",
          type: "checkbox",
        },
        {
          key: "driverDutyAllocation",
          label: "Driver Duty Allocation",
          type: "checkbox",
        },
        {
          key: "conductorDutyAllocation",
          label: "Conductor Duty Allocation",
          type: "checkbox",
        },
        {
          key: "staffRosterPreparation",
          label: "Staff Duty Roster Preparation",
          type: "checkbox",
        },
        {
          key: "shiftManagement",
          label: "Shift Management",
          type: "checkbox",
        },
        {
          key: "staffAttendanceMonitoring",
          label: "Staff Attendance Monitoring",
          type: "checkbox",
        },
        {
          key: "staffAvailabilityMonitoring",
          label: "Staff Availability Monitoring",
          type: "checkbox",
        },
        {
          key: "staffReplacementManagement",
          label: "Staff Replacement Management",
          type: "checkbox",
        },
        {
          key: "staffLeaveCoordination",
          label: "Staff Leave Coordination",
          type: "checkbox",
        },
        {
          key: "staffPerformanceMonitoring",
          label: "Staff Performance Monitoring",
          type: "checkbox",
        },
        {
          key: "staffDisciplineManagement",
          label: "Staff Discipline Coordination",
          type: "checkbox",
        },
        {
          key: "staffTrainingCoordination",
          label: "Staff Training Coordination",
          type: "checkbox",
        },
        {
          key: "staffGrievanceCoordination",
          label: "Staff Grievance Coordination",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 6. DEPOT & STATION OPERATIONS
    // --------------------------------------------------
    {
      title: "Depot & Station Operations",
      description:
        "Capture experience coordinating depots, bus stations and operational facilities.",
      fields: [
        {
          key: "depotOperations",
          label: "Depot Operations Management",
          type: "checkbox",
        },
        {
          key: "depotCoordination",
          label: "Depot Coordination",
          type: "checkbox",
        },
        {
          key: "busStationManagement",
          label: "Bus Station Operations Coordination",
          type: "checkbox",
        },
        {
          key: "departureBayManagement",
          label: "Departure Bay Management",
          type: "checkbox",
        },
        {
          key: "parkingManagement",
          label: "Bus Parking Coordination",
          type: "checkbox",
        },
        {
          key: "depotVehicleMovement",
          label: "Depot Vehicle Movement Coordination",
          type: "checkbox",
        },
        {
          key: "depotStaffCoordination",
          label: "Depot Staff Coordination",
          type: "checkbox",
        },
        {
          key: "depotMaintenanceCoordination",
          label: "Depot Maintenance Coordination",
          type: "checkbox",
        },
        {
          key: "stationFacilityCoordination",
          label: "Station Facility Coordination",
          type: "checkbox",
        },
        {
          key: "interDepotCoordination",
          label: "Inter-Depot Coordination",
          type: "checkbox",
        },
        {
          key: "depotReporting",
          label: "Depot Operational Reporting",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 7. JOURNEY MONITORING & CONTROL
    // --------------------------------------------------
    {
      title: "Journey Monitoring & Control",
      description:
        "Capture experience monitoring live bus operations, journey progress and service performance.",
      fields: [
        {
          key: "journeyMonitoring",
          label: "Live Journey Monitoring",
          type: "checkbox",
        },
        {
          key: "gpsTrackingMonitoring",
          label: "GPS-Based Bus Tracking",
          type: "checkbox",
        },
        {
          key: "vehicleLocationMonitoring",
          label: "Vehicle Location Monitoring",
          type: "checkbox",
        },
        {
          key: "realTimeScheduleMonitoring",
          label: "Real-Time Schedule Monitoring",
          type: "checkbox",
        },
        {
          key: "delayMonitoring",
          label: "Bus Delay Monitoring",
          type: "checkbox",
        },
        {
          key: "routeDeviationMonitoring",
          label: "Route Deviation Monitoring",
          type: "checkbox",
        },
        {
          key: "tripProgressMonitoring",
          label: "Trip Progress Monitoring",
          type: "checkbox",
        },
        {
          key: "controlRoomOperations",
          label: "Transport Control Room Operations",
          type: "checkbox",
        },
        {
          key: "driverCommunication",
          label: "Driver Communication & Coordination",
          type: "checkbox",
        },
        {
          key: "passengerServiceMonitoring",
          label: "Passenger Service Monitoring",
          type: "checkbox",
        },
        {
          key: "operationalEscalation",
          label: "Operational Escalation Management",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 8. INCIDENT & EMERGENCY MANAGEMENT
    // --------------------------------------------------
    {
      title: "Incident & Emergency Management",
      description:
        "Capture experience handling operational disruptions, road incidents and passenger emergencies.",
      fields: [
        {
          key: "incidentManagement",
          label: "Operational Incident Management",
          type: "checkbox",
        },
        {
          key: "roadAccidentCoordination",
          label: "Road Accident Coordination",
          type: "checkbox",
        },
        {
          key: "vehicleBreakdownManagement",
          label: "Vehicle Breakdown Management",
          type: "checkbox",
        },
        {
          key: "routeDiversionManagement",
          label: "Route Diversion Management",
          type: "checkbox",
        },
        {
          key: "weatherDisruptionManagement",
          label: "Adverse Weather Disruption Management",
          type: "checkbox",
        },
        {
          key: "hillRouteEmergencyManagement",
          label: "Hill Route Emergency Coordination",
          type: "checkbox",
        },
        {
          key: "passengerEmergencyCoordination",
          label: "Passenger Emergency Coordination",
          type: "checkbox",
        },
        {
          key: "emergencyServiceCoordination",
          label: "Police / Ambulance Coordination",
          type: "checkbox",
        },
        {
          key: "crisisCommunication",
          label: "Crisis Communication",
          type: "checkbox",
        },
        {
          key: "incidentInvestigation",
          label: "Incident Investigation & Reporting",
          type: "checkbox",
        },
        {
          key: "businessContinuityPlanning",
          label: "Transport Service Continuity Planning",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 9. PERFORMANCE & OPERATIONAL REPORTING
    // --------------------------------------------------
    {
      title: "Performance & Operational Reporting",
      description:
        "Capture experience monitoring service performance, operational targets and management reports.",
      fields: [
        {
          key: "performanceMonitoring",
          label: "Operational Performance Monitoring",
          type: "checkbox",
        },
        {
          key: "busUtilizationAnalysis",
          label: "Bus Utilization Analysis",
          type: "checkbox",
        },
        {
          key: "tripCompletionAnalysis",
          label: "Trip Completion Analysis",
          type: "checkbox",
        },
        {
          key: "scheduleAdherenceAnalysis",
          label: "Schedule Adherence Analysis",
          type: "checkbox",
        },
        {
          key: "routePerformanceAnalysis",
          label: "Route Performance Analysis",
          type: "checkbox",
        },
        {
          key: "passengerLoadAnalysis",
          label: "Passenger Load Analysis",
          type: "checkbox",
        },
        {
          key: "revenueMonitoring",
          label: "Transport Revenue Monitoring",
          type: "checkbox",
        },
        {
          key: "operationalCostMonitoring",
          label: "Operational Cost Monitoring",
          type: "checkbox",
        },
        {
          key: "fuelEfficiencyMonitoring",
          label: "Fuel Efficiency Monitoring",
          type: "checkbox",
        },
        {
          key: "operationalReporting",
          label: "Daily / Monthly Operational Reporting",
          type: "checkbox",
        },
        {
          key: "managementReportPreparation",
          label: "Management Report Preparation",
          type: "checkbox",
        },
        {
          key: "kpiMonitoring",
          label: "KPI Monitoring",
          type: "checkbox",
        },
        {
          key: "dataAnalysis",
          label: "Operational Data Analysis",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 10. PASSENGER SERVICE & COMPLAINT MANAGEMENT
    // --------------------------------------------------
    {
      title: "Passenger Service & Complaint Management",
      description:
        "Capture experience ensuring passenger service quality and resolving operational complaints.",
      fields: [
        {
          key: "passengerServiceManagement",
          label: "Passenger Service Management",
          type: "checkbox",
        },
        {
          key: "passengerComplaintHandling",
          label: "Passenger Complaint Handling",
          type: "checkbox",
        },
        {
          key: "complaintResolution",
          label: "Complaint Resolution Coordination",
          type: "checkbox",
        },
        {
          key: "customerSupportCoordination",
          label: "Customer Support Team Coordination",
          type: "checkbox",
        },
        {
          key: "passengerFeedbackMonitoring",
          label: "Passenger Feedback Monitoring",
          type: "checkbox",
        },
        {
          key: "serviceQualityMonitoring",
          label: "Service Quality Monitoring",
          type: "checkbox",
        },
        {
          key: "lostAndFoundCoordination",
          label: "Lost & Found Coordination",
          type: "checkbox",
        },
        {
          key: "specialPassengerAssistance",
          label: "Special Passenger Assistance Coordination",
          type: "checkbox",
        },
        {
          key: "publicGrievanceManagement",
          label: "Public Grievance Management",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 11. TRANSPORT SYSTEMS & DIGITAL TOOLS
    // --------------------------------------------------
    {
      title: "Transport Systems & Digital Tools",
      description:
        "Capture experience using transport management software and operational technology.",
      fields: [
        {
          key: "transportSystems",
          label: "Transport Management Systems Used",
          type: "select",
          options: roleSpecificOptions.transportSystems,
        },
        {
          key: "otherTransportSystem",
          label: "Other Transport System",
          placeholder: "Specify other system",
        },
        {
          key: "fleetManagementSystemExperience",
          label: "Fleet Management Software",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "gpsTrackingSystemExperience",
          label: "GPS Tracking Software",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "schedulingSoftwareExperience",
          label: "Scheduling & Route Planning Software",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "ticketingSystemExperience",
          label: "Online Ticketing / Reservation Software",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "attendanceSystemExperience",
          label: "Staff Attendance Management System",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "reportingSoftwareExperience",
          label: "Reporting & Analytics Software",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "erpSystemExperience",
          label: "ERP / Enterprise Management Software",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "spreadsheetProficiency",
          label: "Spreadsheet Proficiency",
          type: "select",
          options: [
            "Basic",
            "Intermediate",
            "Advanced",
          ],
        },
        {
          key: "computerProficiency",
          label: "Computer Proficiency",
          type: "select",
          options: [
            "Basic",
            "Intermediate",
            "Advanced",
          ],
        },
      ],
    },

    // --------------------------------------------------
    // 12. COMPLIANCE & TRANSPORT DOCUMENTATION
    // --------------------------------------------------
    {
      title: "Compliance & Transport Documentation",
      description:
        "Capture experience coordinating operational records, permits and transport compliance activities.",
      fields: [
        {
          key: "permitCoordination",
          label: "Vehicle / Route Permit Coordination",
          type: "checkbox",
        },
        {
          key: "vehicleFitnessDocumentation",
          label: "Vehicle Fitness Documentation Monitoring",
          type: "checkbox",
        },
        {
          key: "insuranceDocumentation",
          label: "Vehicle Insurance Documentation Monitoring",
          type: "checkbox",
        },
        {
          key: "transportComplianceMonitoring",
          label: "Transport Compliance Monitoring",
          type: "checkbox",
        },
        {
          key: "tripRecordMaintenance",
          label: "Trip Record Maintenance",
          type: "checkbox",
        },
        {
          key: "dutyRecordMaintenance",
          label: "Staff Duty Record Maintenance",
          type: "checkbox",
        },
        {
          key: "operationalAuditCoordination",
          label: "Operational Audit Coordination",
          type: "checkbox",
        },
        {
          key: "statutoryReporting",
          label: "Statutory / Regulatory Reporting",
          type: "checkbox",
        },
        {
          key: "documentRecordManagement",
          label: "Transport Document & Record Management",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 13. MANAGEMENT & LEADERSHIP RESPONSIBILITIES
    // --------------------------------------------------
    {
      title: "Management & Leadership Responsibilities",
      description:
        "Capture experience in supervising teams, making operational decisions and coordinating departments.",
      fields: [
        {
          key: "teamLeadership",
          label: "Team Leadership",
          type: "checkbox",
        },
        {
          key: "departmentCoordination",
          label: "Interdepartmental Coordination",
          type: "checkbox",
        },
        {
          key: "decisionMaking",
          label: "Operational Decision Making",
          type: "checkbox",
        },
        {
          key: "resourcePlanning",
          label: "Operational Resource Planning",
          type: "checkbox",
        },
        {
          key: "budgetCoordination",
          label: "Operational Budget Coordination",
          type: "checkbox",
        },
        {
          key: "vendorCoordination",
          label: "Vendor / Service Provider Coordination",
          type: "checkbox",
        },
        {
          key: "targetManagement",
          label: "Operational Target Management",
          type: "checkbox",
        },
        {
          key: "processImprovement",
          label: "Operational Process Improvement",
          type: "checkbox",
        },
        {
          key: "policyImplementation",
          label: "Transport Policy Implementation",
          type: "checkbox",
        },
        {
          key: "conflictResolution",
          label: "Staff / Department Conflict Resolution",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 14. OPERATIONS MANAGEMENT TRAINING
    // --------------------------------------------------
    {
      title: "Operations Management Training",
      description:
        "Capture relevant training related to transport management, safety and operational planning.",
      fields: [
        {
          key: "transportManagementTraining",
          label: "Transport Management Training Completed",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "transportManagementTrainingName",
          label: "Training Programme Name",
          placeholder: "Enter training name",
        },
        {
          key: "transportManagementTrainingProvider",
          label: "Training Provider / Institution",
          placeholder: "Enter provider name",
        },
        {
          key: "transportManagementTrainingDate",
          label: "Training Completion Date",
          type: "date",
        },
        {
          key: "fleetManagementTraining",
          label: "Fleet Management Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "routePlanningTraining",
          label: "Route Planning Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "safetyManagementTraining",
          label: "Transport Safety Management Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "emergencyManagementTraining",
          label: "Emergency Management Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "leadershipTraining",
          label: "Leadership / Management Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "complianceTraining",
          label: "Transport Compliance Training",
          type: "select",
          options: yesNoOptions,
        },
      ],
    },

    // --------------------------------------------------
    // 15. ADDITIONAL OPERATIONS INFORMATION
    // --------------------------------------------------
    {
      title: "Additional Operations Information",
      description:
        "Capture any additional operational responsibilities or relevant management information.",
      fields: [
        {
          key: "operationalSpecialization",
          label: "Area of Operational Specialization",
          type: "textarea",
          placeholder:
            "Describe key areas of transport operations specialization",
        },
        {
          key: "majorProjectsHandled",
          label: "Major Transport Projects Handled",
          type: "textarea",
          placeholder:
            "Mention major projects, operational improvements or initiatives",
        },
        {
          key: "operationalAchievements",
          label: "Major Operational Achievements",
          type: "textarea",
          placeholder:
            "Describe significant achievements in transport operations",
        },
        {
          key: "additionalOperationsInformation",
          label: "Additional Information",
          type: "textarea",
          placeholder:
            "Enter any other relevant information",
        },
        {
          key: "operationsManagerDeclaration",
          label: "Employee Declaration",
          type: "textarea",
          placeholder:
            "Enter declaration regarding the accuracy of the information provided",
        },
      ],
    },
  ],
};


// ==================================================
// 2. FLEET MANAGER
// ==================================================

export const fleetManagerConfig: RoleConfig = {
  sections: [
    {
      title: "Fleet Management Experience",
      fields: [
        {
          key: "fleetManagementExperience",
          label: "Fleet Management Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "vehicleMaintenanceExperience",
          label: "Vehicle Maintenance Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "fleetPlanningExperience",
          label: "Fleet Planning Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "fleetOperationsExperience",
          label: "Fleet Operations Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "publicTransportFleetExperience",
          label: "Public Transport Fleet Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "maximumFleetHandled",
          label: "Largest Fleet Managed",
          type: "number",
          min: 0,
          placeholder: "Enter number of vehicles",
          suffix: "Vehicles",
        },
      ],
    },

    {
      title: "Fleet Planning & Vehicle Allocation",
      fields: [
        {
          key: "fleetPlanning",
          label: "Fleet Planning",
          type: "checkbox",
        },
        {
          key: "vehicleProcurementPlanning",
          label: "Vehicle Procurement Planning",
          type: "checkbox",
        },
        {
          key: "vehicleAllocation",
          label: "Vehicle Allocation",
          type: "checkbox",
        },
        {
          key: "routeBasedVehicleAllocation",
          label: "Route-Based Vehicle Allocation",
          type: "checkbox",
        },
        {
          key: "vehicleScheduling",
          label: "Vehicle Scheduling",
          type: "checkbox",
        },
        {
          key: "vehicleAvailability",
          label: "Vehicle Availability Management",
          type: "checkbox",
        },
        {
          key: "fleetUtilizationPlanning",
          label: "Fleet Utilization Planning",
          type: "checkbox",
        },
        {
          key: "vehicleReplacementPlanning",
          label: "Vehicle Replacement Planning",
          type: "checkbox",
        },
        {
          key: "fleetExpansionPlanning",
          label: "Fleet Expansion Planning",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Vehicle Inspection & Maintenance",
      fields: [
        {
          key: "vehicleInspection",
          label: "Vehicle Inspection",
          type: "checkbox",
        },
        {
          key: "preventiveMaintenance",
          label: "Preventive Maintenance",
          type: "checkbox",
        },
        {
          key: "correctiveMaintenance",
          label: "Corrective Maintenance",
          type: "checkbox",
        },
        {
          key: "maintenanceScheduling",
          label: "Maintenance Scheduling",
          type: "checkbox",
        },
        {
          key: "repairManagement",
          label: "Repair Management",
          type: "checkbox",
        },
        {
          key: "workshopCoordination",
          label: "Workshop Coordination",
          type: "checkbox",
        },
        {
          key: "sparePartsManagement",
          label: "Spare Parts Management",
          type: "checkbox",
        },
        {
          key: "vehicleFitnessMonitoring",
          label: "Vehicle Fitness Monitoring",
          type: "checkbox",
        },
        {
          key: "maintenanceRecordManagement",
          label: "Maintenance Record Management",
          type: "checkbox",
        },
        {
          key: "maintenanceKnowledge",
          label: "Vehicle Maintenance Knowledge",
          type: "select",
          options: roleSpecificOptions.vehicleMaintenance,
        },
      ],
    },

    {
      title: "Breakdown & Repair Management",
      fields: [
        {
          key: "vehicleBreakdownManagement",
          label: "Vehicle Breakdown Management",
          type: "checkbox",
        },
        {
          key: "roadsideAssistanceCoordination",
          label: "Roadside Assistance Coordination",
          type: "checkbox",
        },
        {
          key: "emergencyRepairCoordination",
          label: "Emergency Repair Coordination",
          type: "checkbox",
        },
        {
          key: "vehicleRecoveryManagement",
          label: "Vehicle Recovery Management",
          type: "checkbox",
        },
        {
          key: "breakdownRecordManagement",
          label: "Breakdown Record Management",
          type: "checkbox",
        },
        {
          key: "repairCostMonitoring",
          label: "Repair Cost Monitoring",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Vehicle Documentation & Compliance",
      fields: [
        {
          key: "insuranceManagement",
          label: "Vehicle Insurance Management",
          type: "checkbox",
        },
        {
          key: "permitManagement",
          label: "Vehicle Permit Management",
          type: "checkbox",
        },
        {
          key: "vehicleFitnessCertificateManagement",
          label: "Vehicle Fitness Certificate Management",
          type: "checkbox",
        },
        {
          key: "pollutionCertificateManagement",
          label: "Pollution Certificate Management",
          type: "checkbox",
        },
        {
          key: "registrationCertificateManagement",
          label: "Registration Certificate Management",
          type: "checkbox",
        },
        {
          key: "taxAndFeeManagement",
          label: "Vehicle Tax & Fee Management",
          type: "checkbox",
        },
        {
          key: "complianceExpiryTracking",
          label: "Document Expiry Tracking",
          type: "checkbox",
        },
        {
          key: "vehicleComplianceMonitoring",
          label: "Vehicle Compliance Monitoring",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Fuel & Operating Cost Management",
      fields: [
        {
          key: "fuelManagement",
          label: "Fuel Management",
          type: "checkbox",
        },
        {
          key: "fuelConsumptionMonitoring",
          label: "Fuel Consumption Monitoring",
          type: "checkbox",
        },
        {
          key: "fuelEfficiencyAnalysis",
          label: "Fuel Efficiency Analysis",
          type: "checkbox",
        },
        {
          key: "fuelExpenseMonitoring",
          label: "Fuel Expense Monitoring",
          type: "checkbox",
        },
        {
          key: "operatingCostManagement",
          label: "Vehicle Operating Cost Management",
          type: "checkbox",
        },
        {
          key: "maintenanceBudgetManagement",
          label: "Maintenance Budget Management",
          type: "checkbox",
        },
        {
          key: "costOptimization",
          label: "Fleet Cost Optimization",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Fleet Performance & Reporting",
      fields: [
        {
          key: "fleetPerformanceMonitoring",
          label: "Fleet Performance Monitoring",
          type: "checkbox",
        },
        {
          key: "fleetUtilizationAnalysis",
          label: "Fleet Utilization Analysis",
          type: "checkbox",
        },
        {
          key: "vehicleDowntimeMonitoring",
          label: "Vehicle Downtime Monitoring",
          type: "checkbox",
        },
        {
          key: "maintenancePerformanceMonitoring",
          label: "Maintenance Performance Monitoring",
          type: "checkbox",
        },
        {
          key: "fleetCostReporting",
          label: "Fleet Cost Reporting",
          type: "checkbox",
        },
        {
          key: "fleetPerformanceReporting",
          label: "Fleet Performance Reporting",
          type: "checkbox",
        },
        {
          key: "fleetDataAnalysis",
          label: "Fleet Data Analysis",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Team & Department Coordination",
      fields: [
        {
          key: "maintenanceTeamCoordination",
          label: "Maintenance Team Coordination",
          type: "checkbox",
        },
        {
          key: "driverCoordination",
          label: "Driver Coordination",
          type: "checkbox",
        },
        {
          key: "depotCoordination",
          label: "Depot Coordination",
          type: "checkbox",
        },
        {
          key: "workshopStaffCoordination",
          label: "Workshop Staff Coordination",
          type: "checkbox",
        },
        {
          key: "vendorCoordination",
          label: "External Vendor Coordination",
          type: "checkbox",
        },
        {
          key: "sparePartsVendorCoordination",
          label: "Spare Parts Vendor Coordination",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Technical Knowledge & Fleet Systems",
      fields: [
        {
          key: "diagnosticToolsKnowledge",
          label: "Vehicle Diagnostic Tools Experience",
          type: "text",
          placeholder: "Enter diagnostic tools used",
        },
        {
          key: "fleetSoftwareKnowledge",
          label: "Fleet Management Software Knowledge",
          type: "text",
          placeholder: "Enter software used",
        },
        {
          key: "vehicleTrackingSystemKnowledge",
          label: "Vehicle Tracking / GPS Systems",
          type: "text",
          placeholder: "Enter systems used",
        },
        {
          key: "maintenanceManagementSystemKnowledge",
          label: "Maintenance Management Systems",
          type: "text",
          placeholder: "Enter systems used",
        },
        {
          key: "vehicleTelematicsKnowledge",
          label: "Vehicle Telematics Knowledge",
          type: "select",
          options: roleSpecificOptions.vehicleMaintenance,
        },
        {
          key: "computerProficiency",
          label: "Computer & Reporting Proficiency",
          type: "select",
          options: roleSpecificOptions.computerProficiency,
        },
      ],
    },

    {
      title: "Additional Fleet Management Information",
      fields: [
        {
          key: "fleetManagementStrengths",
          label: "Key Fleet Management Strengths",
          type: "textarea",
          placeholder: "Describe your relevant strengths and expertise",
        },
        {
          key: "majorFleetProjects",
          label: "Major Fleet Projects Handled",
          type: "textarea",
          placeholder: "Describe significant fleet projects or improvements",
        },
        {
          key: "additionalFleetInformation",
          label: "Additional Information",
          type: "textarea",
          placeholder: "Enter any other relevant fleet management information",
        },
      ],
    },
  ],
};

// ==================================================
// 3. DEPOT MANAGER
// ==================================================

export const depotManagerConfig: RoleConfig = {
  sections: [
    {
      title: "Depot Management Experience",
      fields: [
        {
          key: "depotManagementExperience",
          label: "Depot Management Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "depotOperationsExperience",
          label: "Depot Operations Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "dispatchManagementExperience",
          label: "Dispatch Management Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "publicTransportDepotExperience",
          label: "Public Transport Depot Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "depotStaffManagementExperience",
          label: "Depot Staff Management Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "largestDepotHandled",
          label: "Largest Depot Managed",
          type: "number",
          min: 0,
          placeholder: "Enter number of buses",
          suffix: "Buses",
        },
      ],
    },

    {
      title: "Daily Depot Operations",
      fields: [
        {
          key: "dailyDepotOperations",
          label: "Daily Depot Operations",
          type: "checkbox",
        },
        {
          key: "busArrivalDeparture",
          label: "Bus Arrival & Departure Management",
          type: "checkbox",
        },
        {
          key: "busDispatch",
          label: "Bus Dispatch",
          type: "checkbox",
        },
        {
          key: "parkingManagement",
          label: "Parking & Vehicle Movement",
          type: "checkbox",
        },
        {
          key: "depotOpeningClosing",
          label: "Depot Opening & Closing Procedures",
          type: "checkbox",
        },
        {
          key: "vehicleMovementCoordination",
          label: "Internal Vehicle Movement Coordination",
          type: "checkbox",
        },
        {
          key: "depotInspection",
          label: "Depot Inspection",
          type: "checkbox",
        },
        {
          key: "dailyOperationsMonitoring",
          label: "Daily Operations Monitoring",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Bus Dispatch & Trip Coordination",
      fields: [
        {
          key: "departureScheduleCoordination",
          label: "Departure Schedule Coordination",
          type: "checkbox",
        },
        {
          key: "busAvailabilityCoordination",
          label: "Bus Availability Coordination",
          type: "checkbox",
        },
        {
          key: "vehicleAllocationCoordination",
          label: "Vehicle Allocation Coordination",
          type: "checkbox",
        },
        {
          key: "tripSheetManagement",
          label: "Trip Sheet Management",
          type: "checkbox",
        },
        {
          key: "departureDelayManagement",
          label: "Departure Delay Management",
          type: "checkbox",
        },
        {
          key: "missedTripManagement",
          label: "Missed Trip Management",
          type: "checkbox",
        },
        {
          key: "replacementBusCoordination",
          label: "Replacement Bus Coordination",
          type: "checkbox",
        },
        {
          key: "routeOperationsCoordination",
          label: "Route Operations Coordination",
          type: "checkbox",
        },
        {
          key: "arrivalRecordManagement",
          label: "Bus Arrival Record Management",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Staff & Duty Coordination",
      fields: [
        {
          key: "staffCoordination",
          label: "Depot Staff Coordination",
          type: "checkbox",
        },
        {
          key: "driverDutyCoordination",
          label: "Driver Duty Coordination",
          type: "checkbox",
        },
        {
          key: "conductorDutyCoordination",
          label: "Conductor Duty Coordination",
          type: "checkbox",
        },
        {
          key: "staffAttendanceMonitoring",
          label: "Staff Attendance Monitoring",
          type: "checkbox",
        },
        {
          key: "dutyRosterCoordination",
          label: "Duty Roster Coordination",
          type: "checkbox",
        },
        {
          key: "shiftCoordination",
          label: "Staff Shift Coordination",
          type: "checkbox",
        },
        {
          key: "staffAvailabilityMonitoring",
          label: "Staff Availability Monitoring",
          type: "checkbox",
        },
        {
          key: "staffIssueCoordination",
          label: "Staff Issue Coordination",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Depot Facilities & Infrastructure",
      fields: [
        {
          key: "depotFacilityManagement",
          label: "Depot Facility Management",
          type: "checkbox",
        },
        {
          key: "parkingFacilityManagement",
          label: "Parking Facility Management",
          type: "checkbox",
        },
        {
          key: "workshopFacilityCoordination",
          label: "Workshop Facility Coordination",
          type: "checkbox",
        },
        {
          key: "washingFacilityManagement",
          label: "Bus Washing Facility Management",
          type: "checkbox",
        },
        {
          key: "fuelFacilityCoordination",
          label: "Fuel Facility Coordination",
          type: "checkbox",
        },
        {
          key: "electricityWaterManagement",
          label: "Electricity & Water Facility Management",
          type: "checkbox",
        },
        {
          key: "facilityMaintenanceCoordination",
          label: "Facility Maintenance Coordination",
          type: "checkbox",
        },
        {
          key: "facilityVendorCoordination",
          label: "Facility Vendor Coordination",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Depot Safety & Security",
      fields: [
        {
          key: "depotSafety",
          label: "Depot Safety Management",
          type: "checkbox",
        },
        {
          key: "vehicleMovementSafety",
          label: "Vehicle Movement Safety",
          type: "checkbox",
        },
        {
          key: "fireSafetyManagement",
          label: "Fire Safety Management",
          type: "checkbox",
        },
        {
          key: "emergencyResponseCoordination",
          label: "Emergency Response Coordination",
          type: "checkbox",
        },
        {
          key: "securityStaffCoordination",
          label: "Security Staff Coordination",
          type: "checkbox",
        },
        {
          key: "safetyEquipmentMonitoring",
          label: "Safety Equipment Monitoring",
          type: "checkbox",
        },
        {
          key: "workplaceSafetyInspection",
          label: "Workplace Safety Inspection",
          type: "checkbox",
        },
        {
          key: "incidentReporting",
          label: "Incident Reporting",
          type: "checkbox",
        },
        {
          key: "incidentRecordManagement",
          label: "Incident Record Management",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Passenger Facilities & Public Services",
      fields: [
        {
          key: "passengerFacilityManagement",
          label: "Passenger Facility Management",
          type: "checkbox",
        },
        {
          key: "waitingAreaManagement",
          label: "Passenger Waiting Area Management",
          type: "checkbox",
        },
        {
          key: "drinkingWaterFacility",
          label: "Drinking Water Facility Management",
          type: "checkbox",
        },
        {
          key: "sanitationManagement",
          label: "Sanitation & Cleanliness Management",
          type: "checkbox",
        },
        {
          key: "passengerInformationCoordination",
          label: "Passenger Information Coordination",
          type: "checkbox",
        },
        {
          key: "passengerComplaintCoordination",
          label: "Passenger Complaint Coordination",
          type: "checkbox",
        },
        {
          key: "accessibilityFacilityManagement",
          label: "Accessibility Facility Management",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Depot Records & Administrative Management",
      fields: [
        {
          key: "depotRegisterManagement",
          label: "Depot Register Management",
          type: "checkbox",
        },
        {
          key: "vehicleMovementRecords",
          label: "Vehicle Movement Records",
          type: "checkbox",
        },
        {
          key: "dailyDepotReports",
          label: "Daily Depot Reports",
          type: "checkbox",
        },
        {
          key: "staffDutyRecords",
          label: "Staff Duty Records",
          type: "checkbox",
        },
        {
          key: "fuelConsumptionRecords",
          label: "Fuel Consumption Records",
          type: "checkbox",
        },
        {
          key: "depotExpenseRecords",
          label: "Depot Expense Records",
          type: "checkbox",
        },
        {
          key: "stockAndInventoryRecords",
          label: "Stock & Inventory Records",
          type: "checkbox",
        },
        {
          key: "administrativeDocumentation",
          label: "Administrative Documentation",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Depot Performance & Reporting",
      fields: [
        {
          key: "depotPerformanceMonitoring",
          label: "Depot Performance Monitoring",
          type: "checkbox",
        },
        {
          key: "dailyOperationsReporting",
          label: "Daily Operations Reporting",
          type: "checkbox",
        },
        {
          key: "busUtilizationMonitoring",
          label: "Bus Utilization Monitoring",
          type: "checkbox",
        },
        {
          key: "departurePerformanceMonitoring",
          label: "Departure Performance Monitoring",
          type: "checkbox",
        },
        {
          key: "staffPerformanceMonitoring",
          label: "Staff Performance Monitoring",
          type: "checkbox",
        },
        {
          key: "depotExpenseMonitoring",
          label: "Depot Expense Monitoring",
          type: "checkbox",
        },
        {
          key: "operationalIssueReporting",
          label: "Operational Issue Reporting",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Depot Systems & Digital Tools",
      fields: [
        {
          key: "depotSystems",
          label: "Depot Management Systems Used",
          type: "select",
          options: roleSpecificOptions.depotSystems,
        },
        {
          key: "otherDepotSystem",
          label: "Other Depot System",
          type: "text",
          placeholder: "Specify other system",
        },
        {
          key: "attendanceSystemKnowledge",
          label: "Staff Attendance Systems",
          type: "text",
          placeholder: "Enter systems used",
        },
        {
          key: "vehicleTrackingSystemKnowledge",
          label: "Vehicle Tracking / GPS Systems",
          type: "text",
          placeholder: "Enter systems used",
        },
        {
          key: "digitalReportingKnowledge",
          label: "Digital Reporting Tools",
          type: "text",
          placeholder: "Enter tools used",
        },
        {
          key: "computerProficiency",
          label: "Computer & Reporting Proficiency",
          type: "select",
          options: roleSpecificOptions.computerProficiency,
        },
      ],
    },

    {
      title: "Additional Depot Management Information",
      fields: [
        {
          key: "depotManagementStrengths",
          label: "Key Depot Management Strengths",
          type: "textarea",
          placeholder: "Describe your relevant depot management strengths",
        },
        {
          key: "majorDepotProjects",
          label: "Major Depot Projects Handled",
          type: "textarea",
          placeholder: "Describe significant depot projects or improvements",
        },
        {
          key: "additionalDepotInformation",
          label: "Additional Information",
          type: "textarea",
          placeholder: "Enter any other relevant depot management information",
        },
      ],
    },
  ],
};

// ==================================================
// 4. DRIVER
// ==================================================


export const driverConfig: RoleConfig = {
  sections: [
    // --------------------------------------------------
    // 1. DRIVING LICENCE INFORMATION
    // --------------------------------------------------
    {
      title: "Driving Licence Information",
      description:
        "Capture the driver's official driving licence details and validity.",
      fields: [
        {
          key: "drivingLicenceNumber",
          label: "Driving Licence Number",
          placeholder: "Enter driving licence number",
        },
        {
          key: "licenceHolderName",
          label: "Name on Driving Licence",
          placeholder: "Enter name exactly as printed",
        },
        {
          key: "licenceDateOfBirth",
          label: "Date of Birth on Licence",
          type: "date",
        },
        {
          key: "licenceIssueDate",
          label: "Original Date of Issue",
          type: "date",
        },
        {
          key: "licenceValidFrom",
          label: "Licence Valid From",
          type: "date",
        },
        {
          key: "licenceValidUntil",
          label: "Licence Valid Until",
          type: "date",
        },
        {
          key: "licenceIssuingState",
          label: "Issuing State",
          placeholder: "Select or enter issuing state",
        },
        {
          key: "licenceIssuingAuthority",
          label: "Licensing Authority / RTO",
          placeholder: "Enter RTO name or code",
        },
        {
          key: "licenceRtoCode",
          label: "RTO Code",
          placeholder: "Enter RTO code",
        },
        {
          key: "licenceCurrentStatus",
          label: "Licence Status",
          type: "select",
          options: [
            "Valid",
            "Expired",
            "Suspended",
            "Disqualified",
            "Under Renewal",
          ],
        },
        {
          key: "licenceRenewalApplied",
          label: "Renewal Application Submitted",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "licenceRenewalApplicationNumber",
          label: "Renewal Application Number",
          placeholder: "Enter application number",
        },
      ],
    },

    // --------------------------------------------------
    // 2. LICENCE VEHICLE CLASSES & AUTHORIZATIONS
    // --------------------------------------------------
    {
      title: "Licence Vehicle Classes & Authorizations",
      description:
        "Record the vehicle classes and commercial driving permissions held by the driver.",
      fields: [
        {
          key: "vehicleCategories",
          label: "Vehicle Classes Endorsed on Licence",
          type: "select",
          options: vehicleCategoryOptions,
        },
        {
          key: "otherVehicleCategory",
          label: "Other Vehicle Class",
          placeholder: "Specify other vehicle class",
        },
        {
          key: "transportAuthorization",
          label: "Valid Transport Vehicle Authorization",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "transportAuthorizationType",
          label: "Transport Authorization Type",
          type: "select",
          options: [
            "Transport Vehicle",
            "Passenger Transport",
            "Heavy Passenger Vehicle",
            "Other",
          ],
        },
        {
          key: "transportAuthorizationNumber",
          label: "Transport Authorization Number",
          placeholder: "Enter authorization number",
        },
        {
          key: "transportAuthorizationExpiry",
          label: "Transport Authorization Expiry",
          type: "date",
        },
        {
          key: "hasPublicServiceVehicleBadge",
          label: "Public Service Vehicle Badge Available",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "badgeNumber",
          label: "Badge Number",
          placeholder: "Enter badge number",
        },
        {
          key: "badgeIssuingAuthority",
          label: "Badge Issuing Authority",
          placeholder: "Enter issuing authority",
        },
        {
          key: "badgeIssueDate",
          label: "Badge Issue Date",
          type: "date",
        },
        {
          key: "badgeExpiryDate",
          label: "Badge Expiry Date",
          type: "date",
        },
      ],
    },

    // --------------------------------------------------
    // 3. DRIVING EXPERIENCE
    // --------------------------------------------------
    {
      title: "Professional Driving Experience",
      description:
        "Capture the driver's total experience and experience operating passenger and heavy vehicles.",
      fields: [
        {
          key: "drivingExperienceYears",
          label: "Total Driving Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "drivingExperienceMonths",
          label: "Additional Driving Experience",
          type: "number",
          min: 0,
          placeholder: "Enter months",
          suffix: "Months",
        },
        {
          key: "busDrivingExperienceYears",
          label: "Bus Driving Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "busDrivingExperienceMonths",
          label: "Additional Bus Driving Experience",
          type: "number",
          min: 0,
          placeholder: "Enter months",
          suffix: "Months",
        },
        {
          key: "heavyVehicleExperienceYears",
          label: "Heavy Vehicle Driving Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "hillDrivingExperienceYears",
          label: "Hill / Mountain Route Driving Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "longDistanceDrivingExperienceYears",
          label: "Long-Distance Driving Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "nightDrivingExperience",
          label: "Night Driving Experience",
          type: "select",
          options: [
            "No Experience",
            "Less Than 1 Year",
            "1–3 Years",
            "3–5 Years",
            "More Than 5 Years",
          ],
        },
        {
          key: "passengerVehicleExperience",
          label: "Passenger Transport Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "maximumPassengerVehicleCapacity",
          label: "Maximum Passenger Vehicle Capacity Previously Operated",
          type: "number",
          min: 0,
          placeholder: "Enter passenger capacity",
          suffix: "Passengers",
        },
        {
          key: "previousDrivingOrganization",
          label: "Previous Driving Organization",
          placeholder: "Enter organization name",
        },
        {
          key: "previousDrivingDesignation",
          label: "Previous Driving Designation",
          placeholder: "Enter previous designation",
        },
        {
          key: "previousDrivingOrganizationType",
          label: "Previous Organization Type",
          type: "select",
          options: [
            "Government Transport Corporation",
            "State Road Transport Corporation",
            "Private Bus Operator",
            "Tourism / Travel Operator",
            "School / College Transport",
            "Contract Transport Operator",
            "Other",
          ],
        },
      ],
    },

    // --------------------------------------------------
    // 4. VEHICLE OPERATIONAL KNOWLEDGE
    // --------------------------------------------------
    {
      title: "Vehicle Operational Knowledge",
      description:
        "Record the types of buses operated and the driver's practical vehicle knowledge.",
      fields: [
        {
          key: "previousVehicleTypes",
          label: "Types of Vehicles Previously Operated",
          type: "select",
          options: [
            "Ordinary Bus",
            "Deluxe Bus",
            "AC Bus",
            "Volvo / Premium Bus",
            "Mini Bus",
            "Electric Bus",
            "School Bus",
            "Tourist Bus",
            "Other",
          ],
        },
        {
          key: "otherPreviousVehicleType",
          label: "Other Vehicle Type",
          placeholder: "Specify vehicle type",
        },
        {
          key: "transmissionExperience",
          label: "Transmission Experience",
          type: "select",
          options: [
            "Manual",
            "Automatic",
            "Both",
          ],
        },
        {
          key: "vehicleEngineExperience",
          label: "Vehicle Engine Experience",
          type: "select",
          options: [
            "Diesel",
            "CNG",
            "Electric",
            "Hybrid",
            "Multiple Types",
          ],
        },
        {
          key: "vehicleInspectionKnowledge",
          label: "Pre-Trip Vehicle Inspection Knowledge",
          type: "select",
          options: [
            "Basic",
            "Intermediate",
            "Advanced",
          ],
        },
        {
          key: "vehicleMaintenanceKnowledge",
          label: "Basic Vehicle Maintenance Knowledge",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "vehicleBreakdownHandling",
          label: "Vehicle Breakdown Handling Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "vehicleSafetyEquipmentKnowledge",
          label: "Vehicle Safety Equipment Knowledge",
          type: "select",
          options: yesNoOptions,
        },
      ],
    },

    // --------------------------------------------------
    // 5. HILL ROUTE & ROAD SAFETY EXPERIENCE
    // --------------------------------------------------
    {
      title: "Hill Route & Road Safety Experience",
      description:
        "Important for drivers operating mountainous routes, steep gradients and challenging road conditions.",
      fields: [
        {
          key: "hillRouteDrivingExperience",
          label: "Experience Driving on Hill Routes",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "mountainRoadExperience",
          label: "Mountain Road Driving Experience",
          type: "select",
          options: [
            "No Experience",
            "Basic",
            "Moderate",
            "Extensive",
          ],
        },
        {
          key: "steepGradientDriving",
          label: "Experience on Steep Gradients",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "sharpTurnDriving",
          label: "Experience on Sharp Turns / Hairpin Bends",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "narrowRoadDriving",
          label: "Experience on Narrow Roads",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "adverseWeatherDriving",
          label: "Driving Experience in Adverse Weather",
          type: "select",
          options: [
            "No Experience",
            "Rain",
            "Fog",
            "Snow",
            "Rain and Fog",
            "Multiple Conditions",
          ],
        },
        {
          key: "nightHillDriving",
          label: "Night Driving on Hill Routes",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "hillRouteFamiliarRegions",
          label: "Previously Operated Hill Regions / Routes",
          type: "textarea",
          placeholder: "Mention regions, routes or hill destinations",
        },
      ],
    },

    // --------------------------------------------------
    // 6. ACCIDENT & TRAFFIC VIOLATION HISTORY
    // --------------------------------------------------
    {
      title: "Accident & Traffic Violation History",
      description:
        "Record the driver's declared accident history, traffic violations and licence-related actions.",
      fields: [
        {
          key: "hasAccidentHistory",
          label: "Has the Driver Ever Been Involved in a Road Accident?",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "accidentCount",
          label: "Total Number of Reported Accidents",
          type: "number",
          min: 0,
          placeholder: "Enter number of accidents",
        },
        {
          key: "lastAccidentDate",
          label: "Date of Most Recent Accident",
          type: "date",
        },
        {
          key: "accidentVehicleType",
          label: "Vehicle Involved",
          placeholder: "Enter vehicle type",
        },
        {
          key: "accidentDescription",
          label: "Accident Details",
          type: "textarea",
          placeholder: "Describe the accident and circumstances",
        },
        {
          key: "anyoneInjured",
          label: "Was Anyone Injured?",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "accidentFatality",
          label: "Was There Any Fatality?",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "policeReportFiled",
          label: "Was a Police Report Filed?",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "insuranceClaimFiled",
          label: "Was an Insurance Claim Filed?",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "accidentOutcome",
          label: "Accident Outcome / Case Status",
          type: "textarea",
          placeholder: "Enter settlement, case or investigation details",
        },
        {
          key: "hasTrafficViolationHistory",
          label: "Any Previous Traffic Violations?",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "trafficViolationDetails",
          label: "Traffic Violation Details",
          type: "textarea",
          placeholder: "Mention violation type and relevant details",
        },
        {
          key: "hasLicenceSuspensionHistory",
          label: "Has the Driving Licence Ever Been Suspended?",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "licenceSuspensionDetails",
          label: "Licence Suspension Details",
          type: "textarea",
          placeholder: "Enter reason, duration and current status",
        },
      ],
    },

    // --------------------------------------------------
    // 7. MEDICAL FITNESS & PHYSICAL CAPABILITY
    // --------------------------------------------------
    {
      title: "Medical Fitness",
      description:
        "Capture occupational medical fitness information relevant to professional passenger transport driving.",
      fields: [
        {
          key: "medicalFitnessStatus",
          label: "Medical Fitness Status",
          type: "select",
          options: [
            "Pending",
            "Fit",
            "Fit with Restrictions",
            "Unfit",
            "Expired",
          ],
        },
        {
          key: "medicalExaminationDate",
          label: "Last Medical Examination Date",
          type: "date",
        },
        {
          key: "medicalFitnessExpiryDate",
          label: "Medical Fitness Certificate Expiry",
          type: "date",
        },
        {
          key: "medicalExaminingDoctor",
          label: "Examining Doctor / Medical Practitioner",
          placeholder: "Enter doctor's name",
        },
        {
          key: "medicalExaminingInstitution",
          label: "Medical Examination Institution",
          placeholder: "Enter hospital or institution name",
        },
        {
          key: "visionTestStatus",
          label: "Vision Test Status",
          type: "select",
          options: [
            "Pending",
            "Passed",
            "Passed with Correction",
            "Failed",
          ],
        },
        {
          key: "colourVisionStatus",
          label: "Colour Vision Test Status",
          type: "select",
          options: [
            "Pending",
            "Normal",
            "Impaired",
            "Not Tested",
          ],
        },
        {
          key: "hearingTestStatus",
          label: "Hearing Test Status",
          type: "select",
          options: [
            "Pending",
            "Passed",
            "Failed",
            "Not Tested",
          ],
        },
        {
          key: "medicalRestrictions",
          label: "Medical Restrictions / Work Limitations",
          type: "textarea",
          placeholder: "Enter applicable work restrictions, if any",
        },
        {
          key: "emergencyMedicalInformation",
          label: "Additional Medical Fitness Information",
          type: "textarea",
          placeholder: "Enter relevant occupational fitness information",
        },
      ],
    },

    // --------------------------------------------------
    // 8. DRIVER SAFETY & PROFESSIONAL TRAINING
    // --------------------------------------------------
    {
      title: "Driver Safety & Professional Training",
      description:
        "Record professional driver training, passenger safety and emergency response qualifications.",
      fields: [
        {
          key: "driverTrainingCompleted",
          label: "Professional Driver Training Completed",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "driverTrainingName",
          label: "Training Programme Name",
          placeholder: "Enter training name",
        },
        {
          key: "driverTrainingProvider",
          label: "Training Provider / Institution",
          placeholder: "Enter provider name",
        },
        {
          key: "driverTrainingCompletionDate",
          label: "Training Completion Date",
          type: "date",
        },
        {
          key: "roadSafetyTraining",
          label: "Road Safety Training Completed",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "defensiveDrivingTraining",
          label: "Defensive Driving Training Completed",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "hillDrivingTraining",
          label: "Hill Driving Training Completed",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "passengerSafetyTraining",
          label: "Passenger Safety Training Completed",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "emergencyResponseTraining",
          label: "Emergency Response Training Completed",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "fireSafetyTraining",
          label: "Fire Safety Training Completed",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "firstAidTraining",
          label: "First Aid Training Completed",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "firstAidTrainingExpiry",
          label: "First Aid Certification Expiry",
          type: "date",
        },
        {
          key: "refresherTrainingDate",
          label: "Last Refresher Training Date",
          type: "date",
        },
      ],
    },

    // --------------------------------------------------
    // 9. DRIVER DECLARATIONS & ADDITIONAL INFORMATION
    // --------------------------------------------------
    {
      title: "Driver Declarations & Additional Information",
      description:
        "Capture additional information and declarations relevant to the driver's professional responsibilities.",
      fields: [
        {
          key: "willingToOperateHillRoutes",
          label: "Willing to Operate Hill Routes",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "willingToOperateNightServices",
          label: "Willing to Operate Night Services",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "willingToOperateLongDistanceRoutes",
          label: "Willing to Operate Long-Distance Routes",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "routeRestrictions",
          label: "Any Route or Duty Restrictions",
          type: "textarea",
          placeholder: "Mention any relevant route or duty restrictions",
        },
        {
          key: "additionalDriverInformation",
          label: "Additional Driver Information",
          type: "textarea",
          placeholder: "Enter any other relevant professional information",
        },
        {
          key: "driverDeclaration",
          label: "Driver Declaration",
          type: "textarea",
          placeholder:
            "Enter the driver's declaration regarding the accuracy of the information provided",
        },
      ],
    },
  ],
};


// ==================================================
// 5. CONDUCTOR
// ==================================================


export const conductorConfig: RoleConfig = {
  sections: [
    // --------------------------------------------------
    // 1. CONDUCTOR EXPERIENCE
    // --------------------------------------------------
    {
      title: "Conductor Experience",
      description:
        "Capture the employee's experience in passenger transport, bus operations and ticketing.",
      fields: [
        {
          key: "conductorExperienceYears",
          label: "Total Conductor Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "conductorExperienceMonths",
          label: "Additional Conductor Experience",
          type: "number",
          min: 0,
          placeholder: "Enter months",
          suffix: "Months",
        },
        {
          key: "ticketingExperienceYears",
          label: "Ticketing Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "ticketingExperienceMonths",
          label: "Additional Ticketing Experience",
          type: "number",
          min: 0,
          placeholder: "Enter months",
          suffix: "Months",
        },
        {
          key: "passengerTransportExperienceYears",
          label: "Passenger Transport Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "governmentTransportExperience",
          label: "Government Transport Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "interstateTransportExperience",
          label: "Interstate Bus Operations Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "longDistanceTransportExperience",
          label: "Long-Distance Bus Operations Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "hillRouteConductorExperience",
          label: "Hill Route Conductor Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "previousConductorOrganization",
          label: "Previous Transport Organization",
          placeholder: "Enter organization name",
        },
        {
          key: "previousConductorDesignation",
          label: "Previous Designation",
          placeholder: "Enter designation",
        },
        {
          key: "previousOrganizationType",
          label: "Previous Organization Type",
          type: "select",
          options: [
            "Government Transport Corporation",
            "State Road Transport Corporation",
            "Private Bus Operator",
            "Tourism / Travel Operator",
            "School / College Transport",
            "Contract Transport Operator",
            "Other",
          ],
        },
      ],
    },

    // --------------------------------------------------
    // 2. PASSENGER MANAGEMENT & ASSISTANCE
    // --------------------------------------------------
    {
      title: "Passenger Management & Assistance",
      description:
        "Record passenger service responsibilities handled by the conductor.",
      fields: [
        {
          key: "passengerManagement",
          label: "Passenger Management",
          type: "checkbox",
        },
        {
          key: "passengerAssistance",
          label: "Passenger Assistance",
          type: "checkbox",
        },
        {
          key: "boardingManagement",
          label: "Passenger Boarding Management",
          type: "checkbox",
        },
        {
          key: "deboardingManagement",
          label: "Passenger Deboarding Management",
          type: "checkbox",
        },
        {
          key: "passengerSeatAllocation",
          label: "Passenger Seat Allocation",
          type: "checkbox",
        },
        {
          key: "passengerReservationVerification",
          label: "Passenger Reservation Verification",
          type: "checkbox",
        },
        {
          key: "passengerIdentityVerification",
          label: "Passenger Identity Verification",
          type: "checkbox",
        },
        {
          key: "seniorCitizenAssistance",
          label: "Senior Citizen Assistance",
          type: "checkbox",
        },
        {
          key: "womenAndChildrenAssistance",
          label: "Women & Children Assistance",
          type: "checkbox",
        },
        {
          key: "divyangPassengerAssistance",
          label: "Persons with Disabilities Assistance",
          type: "checkbox",
        },
        {
          key: "concessionPassengerHandling",
          label: "Concession / Discount Passenger Handling",
          type: "checkbox",
        },
        {
          key: "passengerComplaintHandling",
          label: "Passenger Complaint Handling",
          type: "checkbox",
        },
        {
          key: "passengerInformationAssistance",
          label: "Passenger Information & Route Guidance",
          type: "checkbox",
        },
        {
          key: "passengerCrowdManagement",
          label: "Passenger Crowd Management",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 3. TICKETING & RESERVATION OPERATIONS
    // --------------------------------------------------
    {
      title: "Ticketing & Reservation Operations",
      description:
        "Capture experience with ticket issuance, passenger reservations and ticket validation.",
      fields: [
        {
          key: "ticketIssuing",
          label: "Ticket Issuing",
          type: "checkbox",
        },
        {
          key: "ticketVerification",
          label: "Ticket Verification",
          type: "checkbox",
        },
        {
          key: "onboardTicketBooking",
          label: "Onboard Ticket Booking",
          type: "checkbox",
        },
        {
          key: "advanceBookingVerification",
          label: "Advance Booking Verification",
          type: "checkbox",
        },
        {
          key: "onlineTicketVerification",
          label: "Online Ticket Verification",
          type: "checkbox",
        },
        {
          key: "offlineTicketIssuing",
          label: "Offline Ticket Issuing",
          type: "checkbox",
        },
        {
          key: "ticketCancellationHandling",
          label: "Ticket Cancellation Handling",
          type: "checkbox",
        },
        {
          key: "ticketModificationHandling",
          label: "Ticket Modification Handling",
          type: "checkbox",
        },
        {
          key: "seatAvailabilityManagement",
          label: "Seat Availability Management",
          type: "checkbox",
        },
        {
          key: "boardingPointManagement",
          label: "Boarding Point Management",
          type: "checkbox",
        },
        {
          key: "destinationVerification",
          label: "Passenger Destination Verification",
          type: "checkbox",
        },
        {
          key: "concessionTicketIssuing",
          label: "Concession Ticket Issuing",
          type: "checkbox",
        },
        {
          key: "reservationChartHandling",
          label: "Passenger Reservation Chart Handling",
          type: "checkbox",
        },
        {
          key: "ticketCorrectionHandling",
          label: "Ticket Correction / Reissue Handling",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 4. FARE COLLECTION & PAYMENT HANDLING
    // --------------------------------------------------
    {
      title: "Fare Collection & Payment Handling",
      description:
        "Record the conductor's experience in collecting fares and handling passenger payments.",
      fields: [
        {
          key: "fareCollection",
          label: "Cash Fare Collection",
          type: "checkbox",
        },
        {
          key: "digitalPayments",
          label: "Digital Payment Handling",
          type: "checkbox",
        },
        {
          key: "upiPaymentHandling",
          label: "UPI Payment Handling",
          type: "checkbox",
        },
        {
          key: "cardPaymentHandling",
          label: "Card Payment Handling",
          type: "checkbox",
        },
        {
          key: "fareCalculation",
          label: "Fare Calculation",
          type: "checkbox",
        },
        {
          key: "fareConcessionHandling",
          label: "Fare Concession Calculation",
          type: "checkbox",
        },
        {
          key: "changeAndCashHandling",
          label: "Cash Change & Balance Handling",
          type: "checkbox",
        },
        {
          key: "dailyCashReconciliation",
          label: "Daily Cash Reconciliation",
          type: "checkbox",
        },
        {
          key: "ticketRevenueReporting",
          label: "Ticket Revenue Reporting",
          type: "checkbox",
        },
        {
          key: "paymentDisputeHandling",
          label: "Payment Dispute Handling",
          type: "checkbox",
        },
        {
          key: "refundHandling",
          label: "Passenger Refund Handling",
          type: "checkbox",
        },
        {
          key: "cashDepositHandling",
          label: "Cash Deposit / Handover Handling",
          type: "checkbox",
        },
        {
          key: "fareCollectionResponsibility",
          label: "Previous Fare Collection Responsibility",
          type: "select",
          options: [
            "Individual Responsibility",
            "Shared Responsibility",
            "Supervised Responsibility",
            "No Previous Experience",
          ],
        },
      ],
    },

    // --------------------------------------------------
    // 5. TICKETING SYSTEMS & DIGITAL TOOLS
    // --------------------------------------------------
    {
      title: "Ticketing Systems & Digital Tools",
      description:
        "Record the ticketing machines, applications and digital systems the conductor has operated.",
      fields: [
        {
          key: "ticketingSystems",
          label: "Ticketing Systems Used",
          type: "select",
          options: roleSpecificOptions.ticketingSystems,
        },
        {
          key: "otherTicketingSystem",
          label: "Other Ticketing System",
          placeholder: "Specify other system",
        },
        {
          key: "electronicTicketMachineExperience",
          label: "Electronic Ticket Machine (ETM) Experience",
          type: "select",
          options: [
            "No Experience",
            "Basic",
            "Intermediate",
            "Advanced",
          ],
        },
        {
          key: "mobileTicketingApplicationExperience",
          label: "Mobile Ticketing Application Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "barcodeQrScanningExperience",
          label: "QR Code / Barcode Scanning Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "onlineReservationSystemExperience",
          label: "Online Reservation System Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "digitalPaymentDeviceExperience",
          label: "Digital Payment Device Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "gpsTrackingSystemExperience",
          label: "GPS / Vehicle Tracking System Experience",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "smartphoneProficiency",
          label: "Smartphone Operating Proficiency",
          type: "select",
          options: [
            "Basic",
            "Intermediate",
            "Advanced",
          ],
        },
        {
          key: "computerProficiency",
          label: "Computer Operating Proficiency",
          type: "select",
          options: [
            "Basic",
            "Intermediate",
            "Advanced",
            "Not Applicable",
          ],
        },
      ],
    },

    // --------------------------------------------------
    // 6. LUGGAGE & BUS OPERATIONS
    // --------------------------------------------------
    {
      title: "Luggage & Bus Operations",
      description:
        "Capture responsibilities involving luggage, trip coordination and onboard bus operations.",
      fields: [
        {
          key: "luggageHandling",
          label: "Passenger Luggage Handling",
          type: "checkbox",
        },
        {
          key: "luggageTagging",
          label: "Luggage Tagging / Identification",
          type: "checkbox",
        },
        {
          key: "luggageLoading",
          label: "Luggage Loading Coordination",
          type: "checkbox",
        },
        {
          key: "luggageUnloading",
          label: "Luggage Unloading Coordination",
          type: "checkbox",
        },
        {
          key: "luggageSafety",
          label: "Luggage Safety & Loss Prevention",
          type: "checkbox",
        },
        {
          key: "luggageClaimHandling",
          label: "Lost Luggage Claim Handling",
          type: "checkbox",
        },
        {
          key: "tripSheetManagement",
          label: "Trip Sheet Management",
          type: "checkbox",
        },
        {
          key: "passengerManifestHandling",
          label: "Passenger Manifest Handling",
          type: "checkbox",
        },
        {
          key: "busDepartureCoordination",
          label: "Bus Departure Coordination",
          type: "checkbox",
        },
        {
          key: "busStopCoordination",
          label: "Bus Stop Coordination",
          type: "checkbox",
        },
        {
          key: "routeStopManagement",
          label: "Route & Stop Management",
          type: "checkbox",
        },
        {
          key: "driverCoordination",
          label: "Driver Coordination",
          type: "checkbox",
        },
        {
          key: "depotCoordination",
          label: "Depot / Station Coordination",
          type: "checkbox",
        },
        {
          key: "tripDocumentation",
          label: "Trip Documentation & Record Maintenance",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 7. PASSENGER SAFETY & EMERGENCY MANAGEMENT
    // --------------------------------------------------
    {
      title: "Passenger Safety & Emergency Management",
      description:
        "Capture experience in passenger safety, emergency assistance and incident reporting.",
      fields: [
        {
          key: "emergencyAssistance",
          label: "Emergency Assistance",
          type: "checkbox",
        },
        {
          key: "passengerEvacuation",
          label: "Passenger Evacuation Assistance",
          type: "checkbox",
        },
        {
          key: "firstAidAssistance",
          label: "First Aid Assistance",
          type: "checkbox",
        },
        {
          key: "fireEmergencyAssistance",
          label: "Fire Emergency Assistance",
          type: "checkbox",
        },
        {
          key: "accidentEmergencyCoordination",
          label: "Road Accident Emergency Coordination",
          type: "checkbox",
        },
        {
          key: "medicalEmergencyAssistance",
          label: "Passenger Medical Emergency Assistance",
          type: "checkbox",
        },
        {
          key: "womenPassengerSafety",
          label: "Women Passenger Safety Assistance",
          type: "checkbox",
        },
        {
          key: "childPassengerSafety",
          label: "Child Passenger Safety Assistance",
          type: "checkbox",
        },
        {
          key: "emergencyServicesCoordination",
          label: "Police / Ambulance Coordination",
          type: "checkbox",
        },
        {
          key: "emergencyContactHandling",
          label: "Emergency Contact Handling",
          type: "checkbox",
        },
        {
          key: "incidentReporting",
          label: "Incident Reporting",
          type: "checkbox",
        },
        {
          key: "lostAndFound",
          label: "Lost & Found Assistance",
          type: "checkbox",
        },
        {
          key: "passengerConflictManagement",
          label: "Passenger Conflict Management",
          type: "checkbox",
        },
      ],
    },

    // --------------------------------------------------
    // 8. CONDUCTOR TRAINING & CERTIFICATIONS
    // --------------------------------------------------
    {
      title: "Conductor Training & Certifications",
      description:
        "Capture transport-related training and passenger service qualifications.",
      fields: [
        {
          key: "conductorTrainingCompleted",
          label: "Conductor Training Completed",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "conductorTrainingName",
          label: "Training Programme Name",
          placeholder: "Enter training name",
        },
        {
          key: "conductorTrainingProvider",
          label: "Training Provider / Institution",
          placeholder: "Enter provider name",
        },
        {
          key: "conductorTrainingCompletionDate",
          label: "Training Completion Date",
          type: "date",
        },
        {
          key: "passengerServiceTraining",
          label: "Passenger Service Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "ticketingSystemTraining",
          label: "Ticketing System Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "cashHandlingTraining",
          label: "Cash Handling Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "customerServiceTraining",
          label: "Customer Service Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "passengerSafetyTraining",
          label: "Passenger Safety Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "firstAidTraining",
          label: "First Aid Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "emergencyResponseTraining",
          label: "Emergency Response Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "fireSafetyTraining",
          label: "Fire Safety Training",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "refresherTrainingDate",
          label: "Last Refresher Training Date",
          type: "date",
        },
      ],
    },

    // --------------------------------------------------
    // 9. CONDUCTOR DECLARATIONS & ADDITIONAL INFORMATION
    // --------------------------------------------------
    {
      title: "Conductor Declarations & Additional Information",
      description:
        "Capture additional operational information and declarations.",
      fields: [
        {
          key: "willingToWorkInterstateRoutes",
          label: "Willing to Work on Interstate Routes",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "willingToWorkHillRoutes",
          label: "Willing to Work on Hill Routes",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "willingToWorkNightServices",
          label: "Willing to Work on Night Services",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "willingToWorkLongDistanceRoutes",
          label: "Willing to Work on Long-Distance Routes",
          type: "select",
          options: yesNoOptions,
        },
        {
          key: "operationalRestrictions",
          label: "Operational Restrictions",
          type: "textarea",
          placeholder: "Mention any relevant operational restrictions",
        },
        {
          key: "additionalConductorInformation",
          label: "Additional Conductor Information",
          type: "textarea",
          placeholder: "Enter any other relevant information",
        },
        {
          key: "conductorDeclaration",
          label: "Conductor Declaration",
          type: "textarea",
          placeholder:
            "Enter the employee's declaration regarding the accuracy of the information provided",
        },
      ],
    },
  ],
};


// ==================================================
// 6. CUSTOMER SUPPORT EXECUTIVE
// ==================================================

export const customerSupportExecutiveConfig: RoleConfig = {
  sections: [
    {
      title: "Customer Support Experience",
      fields: [
        {
          key: "customerSupportExperienceYears",
          label: "Customer Support Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "customerSupportExperienceMonths",
          label: "Additional Experience",
          type: "number",
          min: 0,
          max: 11,
          placeholder: "Enter months",
          suffix: "Months",
        },
        {
          key: "callCentreExperienceYears",
          label: "Call Centre / Helpdesk Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "transportCustomerServiceExperience",
          label: "Transport / Travel Industry Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
        {
          key: "customerHandlingExperience",
          label: "Customer Handling Experience",
          type: "number",
          min: 0,
          placeholder: "Enter years",
          suffix: "Years",
        },
      ],
    },

    {
      title: "Customer Communication & Assistance",
      fields: [
        {
          key: "customerCommunication",
          label: "Customer Communication",
          type: "checkbox",
        },
        {
          key: "inboundCallHandling",
          label: "Inbound Call Handling",
          type: "checkbox",
        },
        {
          key: "outboundCallHandling",
          label: "Outbound Call Handling",
          type: "checkbox",
        },
        {
          key: "emailSupport",
          label: "Email Support",
          type: "checkbox",
        },
        {
          key: "liveChatSupport",
          label: "Live Chat Support",
          type: "checkbox",
        },
        {
          key: "whatsappSupport",
          label: "WhatsApp / Messaging Support",
          type: "checkbox",
        },
        {
          key: "passengerGuidance",
          label: "Passenger Guidance",
          type: "checkbox",
        },
        {
          key: "travelInformationAssistance",
          label: "Travel Information Assistance",
          type: "checkbox",
        },
        {
          key: "multilingualCustomerSupport",
          label: "Multilingual Customer Support",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Booking & Reservation Support",
      fields: [
        {
          key: "bookingAssistance",
          label: "Booking Assistance",
          type: "checkbox",
        },
        {
          key: "reservationAssistance",
          label: "Reservation Assistance",
          type: "checkbox",
        },
        {
          key: "ticketModificationAssistance",
          label: "Ticket Modification Assistance",
          type: "checkbox",
        },
        {
          key: "seatSelectionAssistance",
          label: "Seat Selection Assistance",
          type: "checkbox",
        },
        {
          key: "boardingInformationAssistance",
          label: "Boarding Point Information",
          type: "checkbox",
        },
        {
          key: "busScheduleInformation",
          label: "Bus Schedule & Timing Information",
          type: "checkbox",
        },
        {
          key: "routeInformationAssistance",
          label: "Route & Destination Information",
          type: "checkbox",
        },
        {
          key: "cancellationAssistance",
          label: "Cancellation Assistance",
          type: "checkbox",
        },
        {
          key: "refundAssistance",
          label: "Refund Assistance",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Complaint & Issue Resolution",
      fields: [
        {
          key: "complaintHandling",
          label: "Complaint Handling",
          type: "checkbox",
        },
        {
          key: "complaintRegistration",
          label: "Complaint Registration",
          type: "checkbox",
        },
        {
          key: "complaintTracking",
          label: "Complaint Tracking",
          type: "checkbox",
        },
        {
          key: "conflictResolution",
          label: "Conflict Resolution",
          type: "checkbox",
        },
        {
          key: "escalationManagement",
          label: "Customer Issue Escalation",
          type: "checkbox",
        },
        {
          key: "delayedBusComplaintHandling",
          label: "Bus Delay Complaint Handling",
          type: "checkbox",
        },
        {
          key: "missedBusAssistance",
          label: "Missed Bus Assistance",
          type: "checkbox",
        },
        {
          key: "paymentIssueResolution",
          label: "Payment Issue Resolution",
          type: "checkbox",
        },
        {
          key: "lostAndFoundSupport",
          label: "Lost & Found Support",
          type: "checkbox",
        },
        {
          key: "serviceRecovery",
          label: "Customer Service Recovery",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Passenger Support & Special Assistance",
      fields: [
        {
          key: "seniorCitizenAssistance",
          label: "Senior Citizen Assistance",
          type: "checkbox",
        },
        {
          key: "divyangPassengerAssistance",
          label: "Passenger with Disabilities Assistance",
          type: "checkbox",
        },
        {
          key: "womenPassengerAssistance",
          label: "Women Passenger Assistance",
          type: "checkbox",
        },
        {
          key: "childPassengerAssistance",
          label: "Child Passenger Assistance",
          type: "checkbox",
        },
        {
          key: "concessionInformation",
          label: "Fare Concession Information",
          type: "checkbox",
        },
        {
          key: "accessibilityInformation",
          label: "Accessibility Information",
          type: "checkbox",
        },
        {
          key: "emergencyPassengerAssistance",
          label: "Emergency Passenger Assistance",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Payment & Refund Support",
      fields: [
        {
          key: "onlinePaymentAssistance",
          label: "Online Payment Assistance",
          type: "checkbox",
        },
        {
          key: "failedTransactionHandling",
          label: "Failed Transaction Handling",
          type: "checkbox",
        },
        {
          key: "duplicatePaymentHandling",
          label: "Duplicate Payment Issue Handling",
          type: "checkbox",
        },
        {
          key: "refundStatusTracking",
          label: "Refund Status Tracking",
          type: "checkbox",
        },
        {
          key: "paymentReconciliationSupport",
          label: "Payment Reconciliation Support",
          type: "checkbox",
        },
        {
          key: "digitalWalletAssistance",
          label: "Digital Wallet Assistance",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Customer Support Operations",
      fields: [
        {
          key: "ticketManagement",
          label: "Customer Support Ticket Management",
          type: "checkbox",
        },
        {
          key: "caseDocumentation",
          label: "Customer Case Documentation",
          type: "checkbox",
        },
        {
          key: "followUpManagement",
          label: "Customer Follow-up Management",
          type: "checkbox",
        },
        {
          key: "serviceRequestManagement",
          label: "Service Request Management",
          type: "checkbox",
        },
        {
          key: "customerFeedbackCollection",
          label: "Customer Feedback Collection",
          type: "checkbox",
        },
        {
          key: "customerSatisfactionMonitoring",
          label: "Customer Satisfaction Monitoring",
          type: "checkbox",
        },
        {
          key: "supportShiftCoordination",
          label: "Support Shift Coordination",
          type: "checkbox",
        },
        {
          key: "supportHandoverManagement",
          label: "Support Handover Management",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Customer Support Systems & Digital Tools",
      fields: [
        {
          key: "customerSupportSystems",
          label: "Customer Support Systems Used",
          type: "select",
          options: roleSpecificOptions.customerSystems,
        },
        {
          key: "otherCustomerSystem",
          label: "Other Customer Support System",
          type: "text",
          placeholder: "Specify other system",
        },
        {
          key: "crmSoftwareKnowledge",
          label: "CRM Software Knowledge",
          type: "text",
          placeholder: "Enter CRM software used",
        },
        {
          key: "ticketingSoftwareKnowledge",
          label: "Ticketing / Helpdesk Software",
          type: "text",
          placeholder: "Enter software used",
        },
        {
          key: "telephonySystemKnowledge",
          label: "Call Centre / Telephony Systems",
          type: "text",
          placeholder: "Enter systems used",
        },
        {
          key: "computerProficiency",
          label: "Computer & Reporting Proficiency",
          type: "select",
          options: roleSpecificOptions.computerProficiency,
        },
      ],
    },

    {
      title: "Reporting & Service Quality",
      fields: [
        {
          key: "dailySupportReporting",
          label: "Daily Support Reporting",
          type: "checkbox",
        },
        {
          key: "complaintReportPreparation",
          label: "Complaint Report Preparation",
          type: "checkbox",
        },
        {
          key: "customerFeedbackReporting",
          label: "Customer Feedback Reporting",
          type: "checkbox",
        },
        {
          key: "responseTimeMonitoring",
          label: "Customer Response Time Monitoring",
          type: "checkbox",
        },
        {
          key: "serviceQualityMonitoring",
          label: "Service Quality Monitoring",
          type: "checkbox",
        },
        {
          key: "customerServiceStandards",
          label: "Customer Service Standards",
          type: "checkbox",
        },
      ],
    },

    {
      title: "Additional Customer Support Information",
      fields: [
        {
          key: "languagesHandled",
          label: "Languages Used for Customer Support",
          type: "text",
          placeholder: "e.g. Hindi, English, Garhwali",
        },
        {
          key: "customerSupportStrengths",
          label: "Key Customer Support Strengths",
          type: "textarea",
          placeholder: "Describe your customer service strengths",
        },
        {
          key: "challengingCustomerCases",
          label: "Experience Handling Challenging Cases",
          type: "textarea",
          placeholder: "Describe relevant customer support situations",
        },
        {
          key: "additionalCustomerSupportInformation",
          label: "Additional Information",
          type: "textarea",
          placeholder: "Enter any other relevant information",
        },
      ],
    },
  ],
};

// ==================================================
// ROLE CONFIGURATION LOOKUP
// ==================================================

export const roleConfigs: Record<string, RoleConfig> = {
  OPERATIONS_MANAGER: operationsManagerConfig,
  FLEET_MANAGER: fleetManagerConfig,
  DEPOT_MANAGER: depotManagerConfig,
  DRIVER: driverConfig,
  CONDUCTOR: conductorConfig,
  CUSTOMER_SUPPORT_EXECUTIVE: customerSupportExecutiveConfig,
};
