#include <stdio.h>
int main(){
    int a[100], n, i, sum = 0;
    printf("Enter the number of elements of the array: ");
    scanf("%d", &n);

    printf("Enter the elements: ");
    for(i = 0; i < n; i++){
        scanf("%d", &a[i]);
        sum += a[i];
    }

    printf("sum = %d\n", sum);
    printf("Average = %.2f", (float)sum / n);
    return 0;
}