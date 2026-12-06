#include <stdio.h>
int main(){
    int n, evensum=0, oddsum=0;
    printf("Enter a number: ");
    scanf("%d", &n);

    for(int i=1; i <= n; i++){
        if( i % 2 == 0){
            evensum = evensum + i;  // can also be written as evensum += i
        } else {
            oddsum = oddsum + i;  // can also be written as oddsum += i
        }
    }
    printf("Sum of even numbers: %d\n", evensum);
    printf("Sum of odd numbers: %d\n", oddsum);
    return 0;
}