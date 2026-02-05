const API_URL = "http://localhost:8000/api";

export async function login(username, password) {
    const response = await fetch(`${API_URL}/token/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({username, password}),
    });

    if (!response.ok) {
        console.log("STATUS:", response.status);
        const data = await response.json();
        console.log("RESPONSE:", data);
        throw new Error("Login Failed");
    }

    return await response.json();
}

export async function getMe(token) {
    const res = await fetch(`${API_URL}/me/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        const data = await res.json(); 
        throw new Error("Error obteniendo usuario");
    }
    return await res.json();    
}