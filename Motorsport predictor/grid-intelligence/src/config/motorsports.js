
export const MOTORSPORTS = [
    {
        id: "f1",
        name: "Formula 1",
        shortName: "F1",
        category: "Open Wheel",
        participantType: "driver",
        color: "#E10600",
        status: "available"
    },
    {
        id: "f2",
        name: "Formula 2",
        shortName: "F2",
        category: "Open Wheel",
        participantType: "driver",
        color: "#0090FF",
        status: "coming_soon"
    },
    {
        id: "f3",
        name: "Formula 3",
        shortName: "F3",
        category: "Open Wheel",
        participantType: "driver",
        color: "#F5A623",
        status: "coming_soon"
    },
    {
        id: "formula-e",
        name: "Formula E",
        shortName: "FE",
        category: "Electric Racing",
        participantType: "driver",
        color: "#00D4FF",
        status: "coming_soon"
    },
    {
        id: "indycar",
        name: "IndyCar",
        shortName: "INDY",
        category: "Open Wheel",
        participantType: "driver",
        color: "#DC2626",
        status: "coming_soon"
    },
    {
        id: "nascar",
        name: "NASCAR",
        shortName: "NASCAR",
        category: "Stock Car",
        participantType: "driver",
        color: "#FACC15",
        status: "coming_soon"
    },
    {
        id: "motogp",
        name: "MotoGP",
        shortName: "MotoGP",
        category: "Motorcycle Racing",
        participantType: "rider",
        color: "#EF4444",
        status: "coming_soon"
    },
    {
        id: "wec",
        name: "World Endurance Championship",
        shortName: "WEC",
        category: "Endurance Racing",
        participantType: "driver",
        color: "#2563EB",
        status: "coming_soon"
    }
];

// Default motorsport
export const DEFAULT_MOTORSPORT = "f1";

// Retrieve a specific motorsport
export const getMotorsport = (id) =>
    MOTORSPORTS.find(
        (motorsport) => motorsport.id === id
    );

// Retrieve all available motorsports
export const getAvailableMotorsports = () =>
    MOTORSPORTS.filter(
        (motorsport) => motorsport.status === "available"
    );
