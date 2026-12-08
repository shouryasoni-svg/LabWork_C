#include <stdio.h>
int main(){
    int a, b, temp;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    printf("HCF of %d and %d:\n", a, b);

    while( b != 0){
        temp = b;
        b = a % b;
        a = temp;
    }
    printf("%d", a);
    return 0;
}