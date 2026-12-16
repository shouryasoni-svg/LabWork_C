#include <stdio.h>
int main(){
    int a[50], b[50], c[100], n, m, i;
    printf("Enter the number of elements of the first array:");
    scanf("%d", &n);
    printf("Enter the elements of the array:");
    for(i = 0; i < n; i++){
        scanf("%d", &a[i]);
    }

    printf("Enter the number of elements of the second array:");
    scanf("%d", &m);
    printf("Enter the elements of the array:");
    for(i = 0; i < m; i++){
        scanf("%d", &b[i]);
    }
    for(i = 0;i < n; i++){
        c[i] = a[i];
    }
    for(i = 0; i < m; i++){
        c[n+i] =b[i];
    }
    printf("The merged array:\n");
    for(i = 0; i < n + m; i++){
        printf("%d ", c[i]);
    }
    return 0;
}