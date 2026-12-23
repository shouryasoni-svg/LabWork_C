#include <stdio.h>
int main(){
    int a[100], n, i, max, min;
    printf("Enter the number of elements: ");
    scanf("%d", &n);

    printf("Enter the elements of the array: ");
    for(i = 0; i < n; i++){
        scanf("%d", &a[i]);
    }

    max = min = a[0];

    for(i = 1; i < n; i++){
        if(a[i] < min){
            min = a[i];
        }

        if(a[i] > max){
            max = a[i];
        }
    }
    printf("Minimum element of the array: %d\nMaximum array of the element: %d", min, max);
    return 0;
}