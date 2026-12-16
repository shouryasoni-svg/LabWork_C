#include <stdio.h>
int main(){
    int a[100], n, i, pos, val;
    printf("Enter the number of elements of the array: ");
    scanf("%d", &n);
    printf("Enter the elements of the array: ");
    for(i = 0; i < n; i++){
        scanf("%d", &a[i]);
    }
    printf("Enter the position:");
    scanf("%d", &pos);
    printf("Enter the value of the element: ");
    scanf("%d", &val);
    
    for(i = n; i >= pos; i--){
        a[i] = a[i-1];
    }
    a[pos-1] = val;
    n++;
     printf("Updated array:\n");
        for(i = 0; i < n; i++){
            printf("%d ", a[i]);
    }
    return 0;
}
    
