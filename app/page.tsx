"use client";

import "./page.css";
import logoSvg from "../assests/TestLogo.svg";
import homeSvg from "../assests/home_FILL0_wght300_GRAD0_opsz24.svg";
import peopleSvg from "../assests/group_FILL0_wght300_GRAD0_opsz24.svg";
import calendarSvg from "../assests/calendar_today_FILL0_wght300_GRAD0_opsz24.svg";
import chatSvg from "../assests/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg";
import transactionSvg from "../assests/credit_card_FILL0_wght300_GRAD0_opsz24.svg";
import settingSvg from "../assests/settings_FILL0_wght300_GRAD0_opsz24.svg";
import moreSvg from "../assests/more_vert_FILL0_wght300_GRAD0_opsz24.svg";
import birthIcon from "../assests/BirthIcon.svg";
import genderSvg from "../assests/FemaleIcon.svg";
import phoneSvg from "../assests/PhoneIcon.svg";
import insuranceSvg from "../assests/InsuranceIcon.svg";
import respiratorySvg from "../assests/respiratory rate.svg";
import tempSvg from "../assests/temperature.svg";
import heartSvg from "../assests/HeartBPM.svg";
import Image from "next/image";
import React from "react";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

// Types
type Vitals = {
  value: number;
  levels?: string;
};

type BloodPressure = {
  systolic: Vitals;
  diastolic: Vitals;
};

export type DiagnosisEntry = {
  month: string;
  year: number;
  blood_pressure: BloodPressure;
  heart_rate: Vitals;
  respiratory_rate: Vitals;
  temperature: Vitals;
};

export interface Patient {
  id?: number;
  name?: string;
  gender?: string;
  age?: number | string;
  avatar?: string;
  profile_picture?: string;
  phone_number?: string;
  date_of_birth?: string;
  emergency_contact?: string;
  insurance_type?: string;
  diagnosis_history?: DiagnosisEntry[];
  diagnostic_list?: {
    name: string;
    description?: string;
    status?: string;
  }[];
}

const options: any = {
  responsive: true,
  interaction: {
    mode: "index",
    intersect: false,
  },
  plugins: {
    legend: {
      position: "top",
    },
    tooltip: {
      callbacks: {
        label: (context: any) => {
          return `${context.dataset.label}: ${context.parsed.y}`;
        },
      },
    },
  },
  scales: {
    y: {
      beginAtZero: false,
    },
  },
};
export default function Home() {
  const [selectedTab, setSelectedTab] = React.useState<string>("Patients");
  const [patients, setPatients] = React.useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = React.useState<Patient | null>(
    null
  );
  const [chartData, setChartData] = React.useState<{
    labels: string[];
    datasets: any[];
  }>({
    labels: [],
    datasets: [],
  });
  const onSelectUser = (data?: DiagnosisEntry[] | null) => {
    if (!data || data.length === 0) {
      setChartData({ labels: [], datasets: [] });
      return;
    }
    const sortedData = [...data].reverse();

    const labels = sortedData.map((item) => `${item.month} ${item.year}`);

    const chartDatas = {
      labels,
      datasets: [
        {
          label: "Systolic BP",
          data: sortedData.map((d) => d.blood_pressure.systolic.value),
          borderWidth: 2,
          tension: 0.4,
          borderColor: "#E53935",
          backgroundColor: "rgba(229,57,53,0.15)",
          pointBackgroundColor: "#E53935",
          pointBorderColor: "#E53935",
        },
        {
          label: "Diastolic BP",
          data: sortedData.map((d) => d.blood_pressure.diastolic.value),
          borderWidth: 2,
          tension: 0.4,
          borderColor: "#FB8C00",
          backgroundColor: "rgba(251,140,0,0.15)",
          pointBackgroundColor: "#FB8C00",
          pointBorderColor: "#FB8C00",
        },
      ],
    };
    setChartData(chartDatas);
  };
  const getPatientList = async () => {
    try {
      const username = "coalition";
      const password = "skills-test";
      const auth = btoa(`${username}:${password}`);
      await fetch("https://fedskillstest.coalitiontechnologies.workers.dev", {
        headers: {
          Authorization: `Basic ${auth}`,
        },
      }).then(async (response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setPatients(result as Patient[]);
        setSelectedPatient((result && result[0]) || null);
        onSelectUser(
          (result && result[0] && result[0].diagnosis_history) || []
        );
      });
    } catch (er) {
      console.log("er", er);
    }
  };
  React.useEffect(() => {
    getPatientList();
  }, []);

  return (
    <div className="mainContainer">
      <div className="headerContainer">
        <div className="headerMainContainer">
          <div className="headerLogo">
            <Image src={logoSvg} height={100} width={180} alt="" />
          </div>
          <div className="headerMenu">
            {[
              { key: "Overview", icon: homeSvg },
              { key: "Patients", icon: peopleSvg },
              { key: "Schedule", icon: calendarSvg },
              { key: "Message", icon: chatSvg },
              { key: "Transactions", icon: transactionSvg },
            ]?.map((item, index) => {
              return (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderRadius: 41,
                    backgroundColor:
                      item?.key === selectedTab ? "#01F0D0" : "white",
                    padding: 15,
                  }}
                  onClick={() => {
                    setSelectedTab(item?.key);
                  }}
                >
                  <Image src={item?.icon} height={10} width={20} alt="" />
                  <p style={{ paddingLeft: 10, color: "black", fontSize: 20 }}>
                    {item?.key}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="headerProfileContainer">
            <Image src={peopleSvg} height={10} width={40} alt="" />
            <div style={{}}>
              <p style={{ fontSize: 12, color: "black", fontWeight: 900 }}>
                Dr.Jose Simmons
              </p>
              <p style={{ fontSize: 10, color: "black" }}>
                General Practitioner
              </p>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                width: 60,
                justifyContent: "space-around",
              }}
            >
              <Image src={settingSvg} height={10} width={30} alt="" />
              <Image src={moreSvg} height={10} width={5} alt="" />
            </div>
          </div>
        </div>
      </div>
      <div
        className="mainContentWrapper"
        style={{
          // height: "90%",
          // maxHeight: "auto",
          width: "100%",
          marginTop: 20,
          display: "flex",
          flexDirection: "row",
        }}
      >
        <div
          className="patientListContainer"
          style={{
            height: "100%",
            width: "20%",
            backgroundColor: "white",
            borderRadius: 20,
          }}
        >
          <p
            style={{
              fontSize: 16,
              color: "black",
              fontWeight: 900,
              margin: 20,
            }}
          >
            Patients
          </p>
          {patients?.map((patient, ind) => {
            return (
              <div
                onClick={() => {
                  setSelectedPatient(patient);
                  onSelectUser(patient?.diagnosis_history);
                }}
                key={ind}
                style={{
                  height: 80,
                  width: "100%",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingLeft: 10,
                  backgroundColor:
                    patient?.phone_number === selectedPatient?.phone_number
                      ? "#D8FCF7 "
                      : "white",
                }}
              >
                <div style={{ height: 50, width: "20%" }}>
                  <Image
                    src={patient?.profile_picture || ""}
                    height={30}
                    width={30}
                    alt=""
                  />
                </div>
                <div style={{ height: 50, width: "70%" }}>
                  <p style={{ fontSize: 14, color: "black", fontWeight: 900 }}>
                    {patient?.name || ""}
                  </p>
                  <p style={{ fontSize: 12, color: "black" }}>
                    {patient?.gender || ""} {patient?.age || ""}
                  </p>
                </div>
                <div style={{ height: 50, width: "10%" }}>
                  <Image src={moreSvg} height={10} width={5} alt="" />
                </div>
              </div>
            );
          })}
        </div>
        <div
          style={{
            height: "100%",
            width: "60%",
            paddingLeft: 20,
            paddingRight: 20,
          }}
        >
          <div
            style={{
              // height: 500,
              width: "100%",
              backgroundColor: "white",
              borderRadius: 20,
              padding: 10,
            }}
          >
            <p
              style={{
                fontSize: 18,
                color: "black",
                fontWeight: 900,
                padding: 10,
              }}
            >
              Diagnosis History
            </p>
            <div
              style={{
                height: 450,
                width: "100%",
                backgroundColor: "#F4F0FE",
              }}
            >
              <p
                style={{
                  fontSize: 14,
                  color: "black",
                  fontWeight: 900,
                  padding: 10,
                }}
              >
                Blood pressure
              </p>
              <Line data={chartData} options={options} />
            </div>
            <div
              style={{
                height: 200,
                width: "100%",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 10,
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: "25%",
                  backgroundColor: "#E0F3FA",
                  borderRadius: 20,
                  padding: 10,
                }}
              >
                <Image src={respiratorySvg} height={100} width={100} alt="" />
                <p
                  style={{
                    fontSize: 14,
                    color: "black",
                    fontWeight: 900,
                  }}
                >
                  Respiratory Rate
                </p>
                <p style={{ fontSize: 14, color: "black", fontWeight: 900 }}>
                  {selectedPatient &&
                  selectedPatient.diagnosis_history &&
                  selectedPatient.diagnosis_history.length > 0
                    ? selectedPatient.diagnosis_history[
                        selectedPatient.diagnosis_history.length - 1
                      ].respiratory_rate?.value
                    : ""}
                </p>
                <p style={{ fontSize: 14, color: "black", fontWeight: 900 }}>
                  {selectedPatient &&
                  selectedPatient.diagnosis_history &&
                  selectedPatient.diagnosis_history.length > 0
                    ? selectedPatient.diagnosis_history[
                        selectedPatient.diagnosis_history.length - 1
                      ].respiratory_rate?.levels
                    : ""}
                </p>
              </div>
              <div
                style={{
                  height: "100%",
                  width: "25%",
                  backgroundColor: "#FFE6E9",
                  borderRadius: 20,
                  padding: 10,
                }}
              >
                <Image src={tempSvg} height={100} width={100} alt="" />
                <p
                  style={{
                    fontSize: 14,
                    color: "black",
                    fontWeight: 900,
                  }}
                >
                  Temparatue
                </p>
                <p style={{ fontSize: 14, color: "black", fontWeight: 900 }}>
                  {selectedPatient &&
                  selectedPatient.diagnosis_history &&
                  selectedPatient.diagnosis_history.length > 0
                    ? selectedPatient.diagnosis_history[
                        selectedPatient.diagnosis_history.length - 1
                      ].temperature?.value
                    : ""}
                </p>
                <p style={{ fontSize: 14, color: "black", fontWeight: 900 }}>
                  {selectedPatient &&
                  selectedPatient.diagnosis_history &&
                  selectedPatient.diagnosis_history.length > 0
                    ? selectedPatient.diagnosis_history[
                        selectedPatient.diagnosis_history.length - 1
                      ].temperature?.levels
                    : ""}
                </p>
              </div>
              <div
                style={{
                  height: "100%",
                  width: "25%",
                  backgroundColor: "#FFE6F1",
                  borderRadius: 20,
                  padding: 10,
                }}
              >
                <Image src={heartSvg} height={100} width={100} alt="" />
                <p
                  style={{
                    fontSize: 14,
                    color: "black",
                    fontWeight: 900,
                  }}
                >
                  Heart Rate
                </p>
                <p style={{ fontSize: 14, color: "black", fontWeight: 900 }}>
                  {selectedPatient &&
                  selectedPatient.diagnosis_history &&
                  selectedPatient.diagnosis_history.length > 0
                    ? selectedPatient.diagnosis_history[
                        selectedPatient.diagnosis_history.length - 1
                      ].heart_rate?.value
                    : ""}
                </p>
                <p style={{ fontSize: 14, color: "black", fontWeight: 900 }}>
                  {selectedPatient &&
                  selectedPatient.diagnosis_history &&
                  selectedPatient.diagnosis_history.length > 0
                    ? selectedPatient.diagnosis_history[
                        selectedPatient.diagnosis_history.length - 1
                      ].heart_rate?.levels
                    : ""}
                </p>
              </div>
            </div>
          </div>
          <div
            style={{
              height: 300,
              width: "100%",
              backgroundColor: "white",
              borderRadius: 20,
              marginTop: 20,
              padding: 20,
            }}
          >
            <p
              style={{
                fontSize: 18,
                color: "black",
                fontWeight: 900,
                padding: 10,
              }}
            >
              Diagnosis List
            </p>
            <div
              style={{
                height: 40,
                width: "100%",
                backgroundColor: "#F6F7F8",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: 20,
              }}
            >
              <p
                style={{
                  width: "33%",
                  fontSize: 18,
                  color: "black",
                  fontWeight: 900,
                  padding: 10,
                }}
              >
                Problem/Diagnosis
              </p>
              <p
                style={{
                  width: "33%",
                  fontSize: 18,
                  color: "black",
                  fontWeight: 900,
                  padding: 10,
                }}
              >
                Description
              </p>
              <p
                style={{
                  width: "33%",
                  fontSize: 18,
                  color: "black",
                  fontWeight: 900,
                  padding: 10,
                }}
              >
                Status
              </p>
            </div>

            {selectedPatient?.diagnostic_list?.map((diag, index) => {
              return (
                <div
                  key={index}
                  style={{
                    height: "auto",
                    width: "100%",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <p
                    style={{
                      width: "33%",
                      fontSize: 12,
                      color: "black",
                      fontWeight: 900,
                      padding: 10,
                    }}
                  >
                    {diag?.name}
                  </p>
                  <p
                    style={{
                      width: "33%",
                      fontSize: 12,
                      color: "black",
                      fontWeight: 900,
                      padding: 10,
                    }}
                  >
                    {diag?.description}
                  </p>
                  <p
                    style={{
                      width: "33%",
                      fontSize: 12,
                      color: "black",
                      fontWeight: 900,
                      padding: 10,
                    }}
                  >
                    {diag?.status}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <div
          style={{
            height: "100%",
            width: "20%",
            backgroundColor: "white",
            borderRadius: 20,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              marginTop: 10,
            }}
          >
            <Image
              src={selectedPatient?.profile_picture || ""}
              height={100}
              width={100}
              alt=""
            />
            <p
              style={{
                fontSize: 14,
                color: "black",
                fontWeight: 900,
                marginTop: 10,
              }}
            >
              {selectedPatient?.name || ""}
            </p>
          </div>
          {[
            {
              label: "Date Of Birth",
              key: "date_of_birth",
              icon: birthIcon,
              value: selectedPatient?.date_of_birth,
            },
            {
              label: "Gender",
              key: "date_of_birth",
              icon: genderSvg,
              value: selectedPatient?.gender,
            },
            {
              label: "Contact info",
              key: "phone_number",
              icon: phoneSvg,
              value: selectedPatient?.phone_number,
            },
            {
              label: "Emergency Contacts",
              key: "emergency_contact",
              icon: phoneSvg,
              value: selectedPatient?.emergency_contact,
            },
            {
              label: "Insurance Provider",
              key: "insurance_type",
              icon: insuranceSvg,
              value: selectedPatient?.insurance_type,
            },
          ]?.map((list, listIndex) => {
            return (
              <div
                key={listIndex}
                style={{
                  height: 60,
                  width: "100%",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 10,
                }}
              >
                <Image src={list?.icon} height={10} width={40} alt="" />
                <div style={{ width: "100%", padding: 10 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: "black" }}>
                    {list?.label}
                  </p>
                  <p style={{ fontSize: 10, fontWeight: 700, color: "black" }}>
                    {list?.value || ""}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
