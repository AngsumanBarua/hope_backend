export class DateUtils {
  public static getMonthDay(date: Date) {
    const month = date.toLocaleString('default', { month: 'short' });
    const day = date.getDate();
    return `${month} ${day}`;
  }
}
