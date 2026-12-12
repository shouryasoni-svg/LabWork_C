#include <stdio.h>
int main(){
    int n, i, a[100];
    printf("Enter the number of elements: ");
    scanf("%d", &n);

    printf("Enter the elements of array: ");
    for(i = 0; i < n; i++){
        scanf("%d", &a[i]);
    }
     printf("Array: ");

     for(i = 0; i < n; i++){
        printf("%d ", a[i]);
     }
     
     return 0;

}