#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String};

#[contract]
pub struct SkillStampContract;

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Admin,
    Stamp(Address, String),
    UserCount(Address),
    Total,
}

#[contractimpl]
impl SkillStampContract {
    /// Sets the issuer wallet. Can only be called once.
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("contract already initialized");
        }

        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::Total, &0_u32);
        env.storage().instance().extend_ttl(50, 100);
    }

    /// Issues a skill stamp to a wallet and returns the wallet's stamp count.
    pub fn issue_stamp(env: Env, to: Address, skill: String) -> u32 {
        let admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("contract is not initialized");
        admin.require_auth();

        let stamp_key = DataKey::Stamp(to.clone(), skill);
        let user_count_key = DataKey::UserCount(to.clone());
        let mut user_count: u32 = env.storage().instance().get(&user_count_key).unwrap_or(0);

        if env.storage().instance().has(&stamp_key) {
            return user_count;
        }

        let mut total: u32 = env.storage().instance().get(&DataKey::Total).unwrap_or(0);
        user_count += 1;
        total += 1;

        env.storage().instance().set(&stamp_key, &true);
        env.storage().instance().set(&user_count_key, &user_count);
        env.storage().instance().set(&DataKey::Total, &total);
        env.storage().instance().extend_ttl(50, 100);

        user_count
    }

    /// Returns true when a wallet already owns a specific skill stamp.
    pub fn has_stamp(env: Env, user: Address, skill: String) -> bool {
        env.storage()
            .instance()
            .get(&DataKey::Stamp(user, skill))
            .unwrap_or(false)
    }

    /// Returns the number of unique skill stamps owned by a wallet.
    pub fn get_stamp_count(env: Env, user: Address) -> u32 {
        env.storage()
            .instance()
            .get(&DataKey::UserCount(user))
            .unwrap_or(0)
    }

    /// Returns all unique skill stamps issued by this contract.
    pub fn get_total_stamps(env: Env) -> u32 {
        env.storage().instance().get(&DataKey::Total).unwrap_or(0)
    }

    /// Returns the current issuer wallet.
    pub fn get_admin(env: Env) -> Address {
        env.storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("contract is not initialized")
    }
}

mod test;
