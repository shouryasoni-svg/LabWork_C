#include <stdio.h>
int main(){
    int n, temp, digits = 0, sum = 0;
    printf("Enter a number: ");
    scanf("%d", &n);

    temp = n;
    while(temp > 0){
        digits++;
        temp = temp/10;
    }
    temp = n;
    while(temp > 0){
        int d = temp % 10;
        int power = 1;
        for(int i=1; i <= digits; i++){
            power *= d;
        }
        sum = sum + power;
        temp = temp/10;
    }
    if(sum == n){
        printf("%d is an armstrong number\n", n);
    } else{
        printf("%d is not an armstrong number\n", n);

}
return 0;
}