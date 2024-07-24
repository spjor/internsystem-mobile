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

