#include <stdio.h>
int main(){
    int a[100], i, n, pos;
    printf("Enter the number of elements of the array: ");
    scanf("%d", &n);
    printf("Enter the elements of the array: ");
    for(i = 0; i < n; i++){
        scanf("%d", &a[i]);
    }
    printf("Enter the positionn to be deleted: ");
    scanf("%d", &pos);
    if(pos < 1 || pos > n){
        printf("Invalid position\n");
        return 1;
    }
    for(i = pos-1; i < n-1; i++){
        a[i] = a[i+1];
    }
    n--;
    printf("Updated array:\n");
    for(i = 0; i < n; i++){
    printf("%d ", a[i]);
    }
    return 0;
}
