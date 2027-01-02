function asteroidCollision(asteroids: number[]): number[] {
    const stack: number[] = [];
    for (const a of asteroids) {
        let alive = true;
        while (alive && a < 0 && stack.length > 0 && stack[stack.length - 1] > 0) {
            const top = stack[stack.length - 1];
            if (top < -a) {
                stack.pop();
            } else if (top === -a) {
                stack.pop();
                alive = false;
            } else {
                alive = false;
            }
        }
        if (alive) stack.push(a);
    }
    return stack;
};
