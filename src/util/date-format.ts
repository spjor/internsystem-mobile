export function toTimeString(date: Date) {
    const hour = pad(date.getHours(), 2);
    const minute = pad(date.getMinutes(), 2);

    return hour + ":" + minute;
 }

 export function toTimeIntervalString(start: Date, end: Date) {
    return toTimeString(start) + " - " + toTimeString(end);
 }

function pad(num: number, size: number) {
    let numStr = num.toString();

    while (numStr.length < size) {
        numStr = "0" + numStr;
    }

    return numStr;
}

export function toDateString(date: Date) {
    return `${pad(date.getDate(), 2)}/${pad(date.getMonth(), 2)}/${date.getFullYear()}`;
}

export const formatPhoneNumber = (phoneNumber: string): string => {
    return phoneNumber.toString().replace(/(\d{3})(?=\d)/g, '$1 ');
  };
  
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  



  export const formatBirthday = (birthday: string): string => {
    const birthdayString = birthday.toString().padStart(6, '0');
    const day = birthdayString.slice(0, 2);
    const monthIndex = parseInt(birthdayString.slice(2, 4), 10) - 1;
    const year = birthdayString.slice(4, 6);
    const currentYearLastTwoDigits = new Date().getFullYear() % 100;
    const century = parseInt(year, 10) > currentYearLastTwoDigits ? '19' : '20';
    const monthName = monthNames[monthIndex];
    return `${day} ${monthName} ${century}${year}`;
  };


  export function formatToSSNDate(date: Date | null): string {
    if (!date) return '';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    return `${day}${month}${year}`;
}
