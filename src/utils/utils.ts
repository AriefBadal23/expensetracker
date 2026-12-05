import {Buckets} from "../types/Buckets.tsx";
import {IdToBucket} from "./BucketMap.ts";


export function getErrorMessage(error:unknown):string{
    let message:string;
    if(error instanceof Error){
        message = error.message;
    }
    else if(error && typeof error === 'object' && 'message' in error){
        message = String(error.message)
    }
    else if(typeof error === 'string'){
        message = error;
    }
    else {
        message = "Something went wrong"
    }
    return message;
}


export function validateDescription(name:string):boolean{
    // Validate if the description is not more then 50 characters and consists out of certain allowed characters.
    const regex = /^[\p{L}0-9][\p{L}0-9\s'-]{1,49}$/u;
    const result= regex.test(name)
    if(result){
        return true
    }
    return false;
}


export function validateAmount(amount:string):boolean{
    // Validate if amount is not larger then 100_000 and more then 0.
    const regex = /^(?:100000|[0-9]{1,5})(?:\.[0-9]{1,2})?$/u
    const result = regex.test(amount)
    if(result && Number(amount) > 0){
        return true
    }
    return false
}

export function validateCreateDate(createDate: Date): boolean {
    // Reject invalid dates such as an Invalid Date object.
    if (Number.isNaN(createDate.getTime())) return false;

    // Normalize today to midnight so today's date is valid regardless of time.
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Calculate a date exactly one year from today.
    const oneYearFromToday = new Date(today);
    oneYearFromToday.setFullYear(today.getFullYear() + 1);

    // The date must be today or in the future, but not more than one year ahead.
    return createDate >= today && createDate <= oneYearFromToday;
}
export function validateBucketId(bucket:number){
    const bucketKeys = Object.values(Buckets) as Buckets[];
    
    const bucketExists = bucketKeys.includes(IdToBucket[bucket])
    if(!bucketExists){
        return false
    }
    return true;
}

export function UserIsLoggedIn():boolean{
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    return !!isLoggedIn;
}

export function validateIcon(icon: string): boolean {
    if (!icon || icon.trim().length === 0) return false;

    // Matches a single emoji "cluster": base emoji/pictograph/keycap/flag,
    // optionally followed by variation selectors, skin-tone modifiers,
    // and zero-width-joiner chained emoji (for sequences like family/profession emoji).
    const emojiSequenceRegex =
        /^(?:(?:\p{Emoji_Presentation}|\p{Emoji}\uFE0F|[0-9#*]\uFE0F?\u20E3|\p{Regional_Indicator}{2})(?:\uFE0F|\uFE0E)?(?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D(?:\p{Emoji_Presentation}|\p{Emoji}\uFE0F)(?:\uFE0F)?(?:\uD83C[\uDFFB-\uDFFF])?)*)+$/u;
    return emojiSequenceRegex.test(icon);
}

export function validateBucketName(name: string): boolean {
    if (!name || name.trim().length === 0) return false;
    const regex = /^[\p{L}0-9\s'-]{1,15}$/u;
    return regex.test(name);
}