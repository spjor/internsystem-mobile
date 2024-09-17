import api from "src/lib/api-client";
import User from "src/types/user";
import { toDateString, toTimeIntervalString } from "src/util/date-format";

const ENDPOINT = '/user';

type CreateUserInput = {
    phone: string,
    name: string,
    password: string
    email: string,
    ssn: string,
    roles: number[]
    priveledge: number
}

type UserCreated = {
    phone: string
}

export async function createUser(payload: CreateUserInput): Promise<UserCreated>  {
    const { data } = await api.post(ENDPOINT, payload);

    return data;
}

type UserResponse = {
    phone: string,
    name: string,
    password: string
    email: string,
    ssn: string,
    roles?: { 
        roleId: number, 
        description: string,
        shiftRequirement:number,
        extraPoints:number,
        shiftWeight:number
    }[],
    priveledge: number,
    lastLogin: string,
    suspended: boolean,
    points: number,
    shiftsThisSemester: number,
    totalShifts: number,
    temporaryleave: boolean,
    suspendedText: string,
    templeaveText: string,
    pointsChangeText: string,
    shiftRequirement: number
}

function transformUser(data: UserResponse): User {
    const roles = data.roles ? data.roles.map((role) => ({
        roleId: role.roleId, 
        description: role.description,
        shiftRequirement: role.shiftRequirement,  
        extraPoints: role.extraPoints,            
        shiftWeight: role.shiftWeight
    })) : [];


    const maxShiftRequirement = roles.reduce((max, role) => Math.max(max, role.shiftRequirement), 0);
    
    

    return {
        phone: data.phone,
        name: data.name,
        email: data.email,
        ssn: data.ssn,
        roles: roles, 
        priveledge: data.priveledge,
        lastLogin: new Date(data.lastLogin),
        suspended: data.suspended,
        points: data.points,
        shiftsThisSemester: data.shiftsThisSemester,
        totalShifts: data.totalShifts,
        maxShiftRequirement: maxShiftRequirement,
        temporaryleave: data.temporaryleave,
        suspendedText: data.suspendedText,
        templeaveText: data.templeaveText,
        pointsChangeText: data.pointsChangeText,
        shiftRequirement: data.shiftRequirement
    };
}


export async function getAllUsers(): Promise<User[]> {
    const { data } = await api.get(ENDPOINT);
    return data.map((user: UserResponse) => transformUser(user));
}

// Vlad
export async function getCurrentUser(phone: string): Promise<User> {
    const { data } = await api.get(`${ENDPOINT}/${phone}`);
    return transformUser(data);
}


export async function updateUserPassword(phone: string, newPassword: string): Promise<void> {
    try {
        await api.put(`${ENDPOINT}/${phone}/update-password`, { password:newPassword }); 
    } catch (error) {
        console.error('Error updating password:', error);
        throw error;
    }
}


export async function verifyPassword(phone: string, providedPassword: string): Promise<boolean> {
    try {
        const { data } = await api.post(`${ENDPOINT}/${phone}/verify-password`, { password:providedPassword });
        console.log(data);
        return data.verified;
    } catch (error) {
        console.error('Error verifying password:', error);
        throw error;
    }
}

export async function updateUserEmail(phone: string, email: string): Promise<void> {
    try {
        await api.put(`${ENDPOINT}/${phone}/update-email`, { email:email });
    } catch (error) {
        console.error('Error updating email:', error);
        throw error;
    }
}


export async function updateUserPhone(phone: string, newPhone: string): Promise<void> {
    try {
        await api.put(`${ENDPOINT}/${phone}/update-phone`, { phone: newPhone });
    } catch (error) {
        console.error('Error updating phone:', error);
        throw error;
    }
}

export async function updateUserBirthday(phone: string, newBirthday: string): Promise<void> {
    try {
        await api.put(`${ENDPOINT}/${phone}/update-birthday`, { ssn: newBirthday });
    } catch (error) {
        console.error('Error updating birthday:', error);
        throw error;
    }
}

export async function deleteUser(phone: string): Promise<void> {
    try {
        await api.delete(`${ENDPOINT}/${phone}`);
    } catch (error) {
        console.error('Error deleting user:', error);
        throw error;
    }
} 

export async function getUserEventAttendances(phone: string) {
    try {
        
        const { data } = await api.get(`/eventattendance/user/${phone}`);
        
        return data.map((event: { fromDate: string; toDate: string; name: string }) => ({
            ...event,
            date: toDateString(new Date(event.fromDate)),
            timeInterval: toTimeIntervalString(new Date(event.fromDate), new Date(event.toDate))
        }));
    } catch (error) {
        console.error('Error fetching event attendances:', error);
        throw error;
    }
}

export async function updateUserRole(phone: string, roleId: number): Promise<void> {
    await api.post(`/user/${phone}/assign-role`, { roleId });
}

export async function updateUserRoles(phone: string, roleIds: number[]): Promise<void> {
    try {
        await api.put(`/user/${phone}/update-roles`, roleIds);
    } catch (error) {
        console.error('Error updating roles:', error);
        throw error;
    }
}

export const suspendUser = async (phone: string, suspendData: { suspendedDate: string | null, suspensionReason: string, suspendedByPhone: string }) => {
    try {
      const response = await api.put(`/user/${phone}/suspend`, suspendData);
      return response.data;
    } catch (error) {
      console.error('Error suspending user:', error);
      throw error;
    }
  };


  export const markUserTempleave = async (phone: string, templeaveData: { templeaveDate: string | null, templeaveText: string, templeaveByPhone: string }) => {
    try {
      const response = await api.put(`/user/${phone}/templeave`, templeaveData);
      return response.data;
    } catch (error) {
      console.error('Error marking user on temporary leave:', error);
      throw error;
    }
  };
  


// Password Reset
export async function requestPasswordReset(email: string): Promise<void> {
    try {
        await api.post(`${ENDPOINT}/request-password-reset`, { email });
    } catch (error) {
        console.error('Error requesting password reset:', error);
        throw error;
    }
}

export async function resetPassword(token: string, newPassword: string): Promise<void> {
    try {
        await api.post(`${ENDPOINT}/reset-password`, { token, newPassword });
    } catch (error) {
        console.error('Error resetting password:', error);
        throw error;
    }
}

type UpdateUserInfoInput = {
    name: string;
    email: string;
    ssn: string;
    priviledge: number;
    shiftRequirement: number;
};

export async function updateUserInfo(phone: string, payload: UpdateUserInfoInput): Promise<void> {
    console.log("Payload:", payload);
    try {
        await api.put(`${ENDPOINT}/${phone}/update-info`, payload);
    } catch (error) {
        console.error('Error updating user info:', error);
        throw error;
    }
}

// Unsuspend User Function
export const unsuspendUser = async (phone: string): Promise<void> => {
    try {
      const response = await api.post(`/user/updateStatus`, null, {
        params: { phone, suspended: false }
      });
      return response.data;
    } catch (error) {
      console.error('Error unsuspending user:', error);
      throw error;
    }
  };
  
  // Remove Temporary Leave Function
  export const removeTemporaryLeave = async (phone: string): Promise<void> => {
    try {
      const response = await api.post(`/user/updateStatus`, null, {
        params: { phone, temporaryLeave: false }
      });
      return response.data;
    } catch (error) {
      console.error('Error removing temporary leave:', error);
      throw error;
    }
  };

  export const updateUserPoints = async (phone: string, newPoints: number, pointsChangeText: string, updatedByPhone: string): Promise<void> => {
    try {
        const response = await api.put(`/user/${phone}/points`, {
            newPoints: newPoints,
            pointsChangeText: pointsChangeText,
            updatedPointsBy: updatedByPhone
        });
        return response.data;
    } catch (error) {
        console.error('Error updating points:', error);
        throw error;
    }
};

// Phone Recovery
/*
export async function requestPhoneRecovery(email:string) {
    try {
        await api.post(`${ENDPOINT}/request-phone-recovery`, { email });
    } catch (error) {
        console.error('Error requesting phone recovery:', error);
        throw error;
    }
}

export async function recoverPhone(token: string): Promise<{ data: { phone: string, message: string } }> {
    try {
      const response = await api.post(`${ENDPOINT}/api/recover-phone`, { token });
      return response; 
    } catch (error) {
      console.error('Error recovering phone:', error);
      throw error;
    }
}  
*/