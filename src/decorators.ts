export function withTimestamp(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    const original = descriptor.value;
    descriptor.value = function (message: string) {
        const now = new Date();
        const formatted = now
            .toISOString()
            .replace("T", " ")
            .split(".")[0]; 
        return original.call(this, `[${formatted}] ${message}`);
    };
}

export function uppercase(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    const original = descriptor.value;
    descriptor.value = function (message: string) {
        return original.call(this, message.toUpperCase());
    };
}
