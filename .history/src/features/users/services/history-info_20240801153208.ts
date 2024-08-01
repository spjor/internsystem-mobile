import api from 'src/lib/api-client'; 

export async function getUserEventAttendances(phone: string) {
    const { data } = await api.get(`/eventattendance/user/${phone}`);
    return data;
}
