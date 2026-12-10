#include <stdio.h>
int main(){
    int a, b, x, y, temp, lcm;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    printf("lcm of %d and %d:\n", a, b);
    x = a;
    y = b;
    while(y != 0){
        temp = y;
        y = x % y;
        x = temp;
    }

    lcm = (a * b)/x;
    printf("%d", lcm);
    return 0;
}