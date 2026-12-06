#include <stdio.h>
int main(){
    int i, n, sum = 0;
    printf("Enter a number: ");
    scanf("%d", &n);

    for(int i=0; i <= n; i++){
        sum = sum + i;  // sum = sum = i can also be written as sum += i
    }
        printf("Sum = %d\n", sum);
    return 0;
}