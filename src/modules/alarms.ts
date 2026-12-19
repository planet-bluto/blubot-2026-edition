import EventEmitter from "events";
import { DateTime } from "luxon";
import schedule from "node-schedule"

export const ALARMS = new EventEmitter()

const rule = new schedule.RecurrenceRule();
rule.minute = 30;
rule.hour = 18;
// rule.tz = 'Etc/UTC';

schedule.scheduleJob(rule, main);

function main() {
  const now = DateTime.now()
  
  if (now.weekday == 7) {
    ALARMS.emit("MOVIE_NIGHT")
  }
}