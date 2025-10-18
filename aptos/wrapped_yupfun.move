
module yupfun::wrapped_yupfun {
    use std::signer;
    use aptos_framework::coin::{Self, Coin};
    use aptos_framework::managed_coin::{Self, register, initialize, mint, burn};

    struct WrappedYUPFUN has store {}

    public fun init_module(account: &signer) {
        register<WrappedYUPFUN>(account);
        initialize<WrappedYUPFUN>(
            account,
            b"YUPFUN Token",
            b"YUPFUN",
            6,
            false
        );
    }

    public fun mint_to(recipient: address, amount: u64, admin: &signer) {
        mint<WrappedYUPFUN>(recipient, amount, admin);
    }

    public fun burn_from(coin: Coin<WrappedYUPFUN>, admin: &signer) {
        burn<WrappedYUPFUN>(coin, admin);
    }
}