#![cfg(test)]

use crate::{SkillStampContract, SkillStampContractClient};
use soroban_sdk::testutils::Address as _;
use soroban_sdk::{Address, Env, String};

#[test]
fn test_skill_stamps() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(SkillStampContract, ());
    let client = SkillStampContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let user = Address::generate(&env);
    let other_user = Address::generate(&env);
    let rust = String::from_str(&env, "Rust Soroban");
    let frontend = String::from_str(&env, "Frontend dApp");

    client.initialize(&admin);

    assert_eq!(client.get_admin(), admin);
    assert_eq!(client.get_stamp_count(&user), 0);
    assert_eq!(client.get_total_stamps(), 0);
    assert!(!client.has_stamp(&user, &rust));

    assert_eq!(client.issue_stamp(&user, &rust), 1);
    assert_eq!(client.issue_stamp(&user, &frontend), 2);
    assert_eq!(client.issue_stamp(&user, &rust), 2);
    assert_eq!(client.issue_stamp(&other_user, &rust), 1);

    assert!(client.has_stamp(&user, &rust));
    assert!(client.has_stamp(&user, &frontend));
    assert!(client.has_stamp(&other_user, &rust));
    assert_eq!(client.get_stamp_count(&user), 2);
    assert_eq!(client.get_stamp_count(&other_user), 1);
    assert_eq!(client.get_total_stamps(), 3);
}
