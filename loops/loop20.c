#include <stdio.h>
int main(){
    int n,i,prime;
    
    for(n = 2; n <= 100; n++){
        prime= 1;

        for(i = 2; i*i <= n; i++){    // i <= n/2 and i < n can also be used instead of i*i <= n 
        if(n % i == 0){
            prime = 0;
            break;
        }
    }
    if(prime){
        printf("%d ", n);
        }
    }
    return 0;
}