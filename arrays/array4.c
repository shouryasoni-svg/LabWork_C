#include <stdio.h>
int main(){
    int a[100], i, n, even =0, odd =0;
    printf("Enter the number of elements of the array: ");
    scanf("%d", &n);
    printf("Enter the elements of the array: ");
    for(i = 0; i < n; i++){
        scanf("%d", &a[i]);
        if( a[i] % 2 == 0)
        even++;
        else odd++;
    }
    printf("Number of even elements: %d\nNumber of odd elements: %d", even, odd);
    return 0;
}